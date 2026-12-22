"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import useSWR from "swr";
import JSZip from "jszip";
import {
  FileArchive,
  Search,
  Check,
  Loader2,
  Download,
  AlertCircle,
  CheckCircle2,
  MinusCircle,
  XCircle,
  Square,
  RotateCcw,
} from "lucide-react";
import {
  buildMonthlyReport,
  REPORT_MONTHS,
  sanitizeFileName,
} from "@/lib/monthly-report-builder";
import { renderReportHtmlToPdfBlob } from "@/lib/bulk-pdf-generator";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

type ProfileRunStatus =
  | "idle"
  | "queued"
  | "fetching"
  | "rendering"
  | "done"
  | "skipped"
  | "error";

interface ProfileProgress {
  status: ProfileRunStatus;
  detail?: string;
}

export default function BulkReportsPage() {
  const { data: profilesRes, isLoading: loadingProfiles } = useSWR("/api/profiles", fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 30000,
  });

  const profiles: any[] = useMemo(
    () => (profilesRes?.data || []).filter((p: any) => !p.isHidden),
    [profilesRes]
  );

  // Selection & search
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Shared report settings
  const now = useMemo(() => new Date(), []);
  const [dateMode, setDateMode] = useState<"monthly" | "custom">("monthly");
  const [selectedMonth, setSelectedMonth] = useState<number>(now.getMonth());
  const [selectedYear, setSelectedYear] = useState<number>(now.getFullYear());
  const formatDateString = (d: Date) => d.toISOString().split("T")[0];
  const [customStart, setCustomStart] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return formatDateString(d);
  });
  const [customEnd, setCustomEnd] = useState<string>(() => formatDateString(new Date()));

  const [savedBrandingLabels, setSavedBrandingLabels] = useState<string[]>([]);
  const [selectedBranding, setSelectedBranding] = useState<string>("");
  const [customBrandingText, setCustomBrandingText] = useState<string>("");
  const [columns, setColumns] = useState<2 | 3>(2);
  const [includeDate, setIncludeDate] = useState(false);
  const [includeReviews, setIncludeReviews] = useState(false);
  const [includePerformance, setIncludePerformance] = useState(false);
  const [onlyAppPosts, setOnlyAppPosts] = useState(true);

  // Run state
  const [isRunning, setIsRunning] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, ProfileProgress>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [totalToProcess, setTotalToProcess] = useState(0);
  const [activeProfileName, setActiveProfileName] = useState("");
  const [zipDownloadUrl, setZipDownloadUrl] = useState<string | null>(null);
  const [zipFileName, setZipFileName] = useState<string>("");
  const [summaryStats, setSummaryStats] = useState<{
    done: number;
    skipped: number;
    failed: number;
  } | null>(null);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const cancelRequestedRef = useRef(false);

  const currentYear = now.getFullYear();
  const years = Array.from({ length: 4 }, (_, i) => currentYear - 2 + i);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = localStorage.getItem("savedBrandingLabels");
    let labelsList = [
      "Managed by Local Panda GMB Manager",
      "Managed by Manjot (SunMacEdits)",
    ];
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          labelsList = parsed;
        }
      } catch {
        // ignore
      }
    }
    setSavedBrandingLabels(labelsList);
    const lastSelected = localStorage.getItem("lastSelectedBranding") || labelsList[0] || "";
    setSelectedBranding(lastSelected);
    if (lastSelected === "custom") {
      setCustomBrandingText(localStorage.getItem("customBrandingText") || "");
    }
  }, []);

  useEffect(() => {
    return () => {
      if (zipDownloadUrl) URL.revokeObjectURL(zipDownloadUrl);
    };
  }, [zipDownloadUrl]);

  const filteredProfiles = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return profiles;
    return profiles.filter(
      (p) =>
        (p.name || "").toLowerCase().includes(q) ||
        (p.address || "").toLowerCase().includes(q) ||
        (p.clientName || "").toLowerCase().includes(q)
    );
  }, [profiles, search]);

  const toggleProfile = (id: string) => {
    if (isRunning) return;
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllVisible = () => {
    if (isRunning) return;
    const visibleIds = filteredProfiles.map((p) => p.id);
    setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
  };

  const selectAll = () => {
    if (isRunning) return;
    setSelectedIds(profiles.map((p) => p.id));
  };

  const clearSelection = () => {
    if (isRunning) return;
    setSelectedIds([]);
  };

  const triggerZipDownload = (url: string, fileName: string) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const runBulkGeneration = async (targetProfileIds: string[]) => {
    if (targetProfileIds.length === 0) return;

    setGlobalError(null);
    setSummaryStats(null);
    if (zipDownloadUrl) {
      URL.revokeObjectURL(zipDownloadUrl);
      setZipDownloadUrl(null);
    }

    // Resolve and persist branding choice
    let resolvedBranding = "";
    if (selectedBranding === "custom") {
      resolvedBranding = customBrandingText.trim();
      if (resolvedBranding && typeof window !== "undefined") {
        const nextLabels = savedBrandingLabels.includes(resolvedBranding)
          ? savedBrandingLabels
          : [...savedBrandingLabels, resolvedBranding];
        localStorage.setItem("savedBrandingLabels", JSON.stringify(nextLabels));
        setSavedBrandingLabels(nextLabels);
        localStorage.setItem("lastSelectedBranding", "custom");
        localStorage.setItem("customBrandingText", resolvedBranding);
      }
    } else {
      resolvedBranding = selectedBranding;
      if (typeof window !== "undefined") {
        localStorage.setItem("lastSelectedBranding", selectedBranding);
      }
    }

    const selectedProfiles = profiles.filter((p) => targetProfileIds.includes(p.id));
    if (selectedProfiles.length === 0) return;

    const initialMap: Record<string, ProfileProgress> = {};
    for (const p of selectedProfiles) {
      initialMap[p.id] = { status: "queued", detail: "Waiting in queue" };
    }
    setProgressMap(initialMap);
    setTotalToProcess(selectedProfiles.length);
    setActiveIndex(0);
    setActiveProfileName("");
    setIsRunning(true);
    cancelRequestedRef.current = false;

    const zip = new JSZip();
    const usedNames = new Set<string>();
    let doneCount = 0;
    let skippedCount = 0;
    let failedCount = 0;

    for (let i = 0; i < selectedProfiles.length; i++) {
      if (cancelRequestedRef.current) break;

      const profile = selectedProfiles[i];
      setActiveIndex(i + 1);
      setActiveProfileName(profile.name || "Client Profile");

      setProgressMap((prev) => ({
        ...prev,
        [profile.id]: { status: "fetching", detail: "Fetching posts & insights..." },
      }));

      try {
        const result = await buildMonthlyReport({
          profileId: profile.id,
          profileName: profile.name || "Client Profile",
          logoUrl: profile.logoUrl || profile.photoUrl || undefined,
          address: profile.address || undefined,
          dateMode,
          selectedMonth,
          selectedYear,
          customStart,
          customEnd,
          columns,
          includeDate,
          includeReviews,
          includePerformance,
          onlyAppPosts,
          resolvedBranding,
          forPdfCanvas: true,
        });

        if (cancelRequestedRef.current) break;

        if (!result.hasData || !result.html) {
          skippedCount++;
          setProgressMap((prev) => ({
            ...prev,
            [profile.id]: {
              status: "skipped",
              detail: result.errorMessage || "No posts or data in this period",
            },
          }));
          continue;
        }

        setProgressMap((prev) => ({
          ...prev,
          [profile.id]: {
            status: "rendering",
            detail: `Rendering PDF (${result.counts.posts} posts)...`,
          },
        }));

        const pdfBlob = await renderReportHtmlToPdfBlob(result.html);

        if (cancelRequestedRef.current) break;

        let pdfFileName = `${result.fileNameBase}.pdf`;
        let suffix = 2;
        while (usedNames.has(pdfFileName)) {
          pdfFileName = `${result.fileNameBase}_${suffix}.pdf`;
          suffix++;
        }
        usedNames.add(pdfFileName);

        zip.file(pdfFileName, pdfBlob);
        doneCount++;

        setProgressMap((prev) => ({
          ...prev,
          [profile.id]: {
            status: "done",
            detail: `Ready (${result.counts.posts} posts${includeReviews ? `, ${result.counts.reviews} reviews` : ""})`,
          },
        }));
      } catch (err: any) {
        console.error(`Bulk report failed for ${profile.name}:`, err);
        failedCount++;
        setProgressMap((prev) => ({
          ...prev,
          [profile.id]: {
            status: "error",
            detail: err?.message || "Failed to generate PDF",
          },
        }));
      }
    }

    setIsRunning(false);
    setSummaryStats({ done: doneCount, skipped: skippedCount, failed: failedCount });

    if (doneCount === 0) {
      setGlobalError(
        cancelRequestedRef.current
          ? "Generation was cancelled before any PDFs completed."
          : "No PDF reports were generated for the selected clients and date range."
      );
      return;
    }

    try {
      const rangeLabel =
        dateMode === "monthly"
          ? `${REPORT_MONTHS[selectedMonth].label}_${selectedYear}`
          : `${customStart}_to_${customEnd}`;
      const agencyPrefix = resolvedBranding
        ? `${sanitizeFileName(resolvedBranding.replace(/^managed by\s+/i, ""))}_`
        : "";
      const outZipName = `${agencyPrefix}Bulk_GMB_Reports_${sanitizeFileName(rangeLabel)}.zip`;

      const zipBlob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(zipBlob);
      setZipDownloadUrl(url);
      setZipFileName(outZipName);
      triggerZipDownload(url, outZipName);
    } catch (err: any) {
      setGlobalError(err?.message || "Failed to package ZIP archive.");
    }
  };

  const handleCancel = () => {
    cancelRequestedRef.current = true;
  };

  const failedIds = useMemo(
    () =>
      Object.entries(progressMap)
        .filter(([, p]) => p.status === "error")
        .map(([id]) => id),
    [progressMap]
  );

  const progressPct =
    totalToProcess > 0 ? Math.round((activeIndex / totalToProcess) * 100) : 0;

  return (
    <div style={{ maxWidth: 1240, margin: "0 auto", padding: "24px 20px 60px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 16,
          marginBottom: 24,
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: "#eff6ff",
                border: "1px solid #dbeafe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#2563eb",
              }}
            >
              <FileArchive size={20} />
            </div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", margin: 0 }}>
                Bulk Client PDF Reports
              </h1>
              <p style={{ fontSize: 13.5, color: "#64748b", margin: "2px 0 0" }}>
                Select clients, choose shared report settings once, and download all PDF reports in a single ZIP file.
              </p>
            </div>
          </div>
        </div>

        {selectedIds.length > 0 && (
          <div
            style={{
              padding: "8px 14px",
              borderRadius: 999,
              background: "#eff6ff",
              border: "1px solid #bfdbfe",
              color: "#1d4ed8",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {selectedIds.length} of {profiles.length} profiles selected
          </div>
        )}
      </div>

      {/* Main 2-column grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.35fr) minmax(320px, 1fr)",
          gap: 20,
          alignItems: "start",
        }}
      >
        {/* LEFT COLUMN: Client Selection */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: 14,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "16px 18px",
              borderBottom: "1px solid #f1f5f9",
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
                flexWrap: "wrap",
              }}
            >
              <h2 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", margin: 0 }}>
                1. Select Clients ({selectedIds.length})
              </h2>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  type="button"
                  onClick={search.trim() ? selectAllVisible : selectAll}
                  disabled={isRunning || profiles.length === 0}
                  style={{
                    padding: "5px 10px",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#2563eb",
                    background: "#eff6ff",
                    border: "1px solid #bfdbfe",
                    borderRadius: 7,
                    cursor: isRunning ? "not-allowed" : "pointer",
                  }}
                >
                  {search.trim() ? "Select Visible" : "Select All"}
                </button>
                <button
                  type="button"
                  onClick={clearSelection}
                  disabled={isRunning || selectedIds.length === 0}
                  style={{
                    padding: "5px 10px",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#475569",
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: 7,
                    cursor: isRunning || selectedIds.length === 0 ? "not-allowed" : "pointer",
                  }}
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Search input */}
            <div style={{ position: "relative" }}>
              <Search
                size={15}
                color="#94a3b8"
                style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search client or profile name..."
                style={{
                  width: "100%",
                  height: 38,
                  padding: "0 12px 0 36px",
                  borderRadius: 9,
                  border: "1px solid #e2e8f0",
                  fontSize: 13,
                  color: "#0f172a",
                  outline: "none",
                  background: "#f8fafc",
                }}
              />
            </div>
          </div>

          {/* Profiles checklist */}
          <div style={{ maxHeight: 590, overflowY: "auto", padding: "8px 10px" }}>
            {loadingProfiles ? (
              <div
                style={{
                  padding: 40,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  color: "#64748b",
                  fontSize: 13,
                }}
              >
                <Loader2 size={16} className="animate-spin" />
                Loading profiles...
              </div>
            ) : filteredProfiles.length === 0 ? (
              <div style={{ padding: 36, textAlign: "center", color: "#64748b", fontSize: 13 }}>
                No matching profiles found.
              </div>
            ) : (
              filteredProfiles.map((profile) => {
                const isSelected = selectedIds.includes(profile.id);
                const prog = progressMap[profile.id];
                const initials = (profile.name || "G").charAt(0).toUpperCase();

                return (
                  <div
                    key={profile.id}
                    onClick={() => toggleProfile(profile.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      padding: "10px 12px",
                      borderRadius: 10,
                      marginBottom: 4,
                      cursor: isRunning ? "default" : "pointer",
                      background: isSelected ? "#eff6ff" : "#ffffff",
                      border: `1px solid ${isSelected ? "#bfdbfe" : "transparent"}`,
                      transition: "all 0.12s ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 11, minWidth: 0 }}>
                      <div
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 5,
                          border: `2px solid ${isSelected ? "#2563eb" : "#cbd5e1"}`,
                          background: isSelected ? "#2563eb" : "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        {isSelected && <Check size={12} color="#ffffff" strokeWidth={3.5} />}
                      </div>

                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 8,
                          background: "#f1f5f9",
                          border: "1px solid #e2e8f0",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 13,
                          fontWeight: 700,
                          color: "#2563eb",
                          flexShrink: 0,
                          overflow: "hidden",
                        }}
                      >
                        {initials}
                      </div>

                      <div style={{ minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: 13.5,
                            fontWeight: 600,
                            color: "#0f172a",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {profile.name}
                        </div>
                        {profile.address && (
                          <div
                            style={{
                              fontSize: 11.5,
                              color: "#64748b",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                            }}
                          >
                            {profile.address}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Per-profile live run status badge */}
                    {prog && prog.status !== "idle" && (
                      <div style={{ flexShrink: 0 }}>
                        {prog.status === "queued" && (
                          <span style={{ fontSize: 11, fontWeight: 600, color: "#64748b", background: "#f1f5f9", padding: "3px 8px", borderRadius: 999 }}>
                            Queued
                          </span>
                        )}
                        {(prog.status === "fetching" || prog.status === "rendering") && (
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                              fontSize: 11,
                              fontWeight: 600,
                              color: "#1d4ed8",
                              background: "#dbeafe",
                              padding: "3px 9px",
                              borderRadius: 999,
                            }}
                          >
                            <Loader2 size={11} className="animate-spin" />
                            {prog.detail}
                          </span>
                        )}
                        {prog.status === "done" && (
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                              fontSize: 11,
                              fontWeight: 600,
                              color: "#047857",
                              background: "#d1fae5",
                              padding: "3px 9px",
                              borderRadius: 999,
                            }}
                          >
                            <CheckCircle2 size={12} />
                            {prog.detail}
                          </span>
                        )}
                        {prog.status === "skipped" && (
                          <span
                            title={prog.detail}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                              fontSize: 11,
                              fontWeight: 600,
                              color: "#b45309",
                              background: "#fef3c7",
                              padding: "3px 9px",
                              borderRadius: 999,
                            }}
                          >
                            <MinusCircle size={12} />
                            Skipped
                          </span>
                        )}
                        {prog.status === "error" && (
                          <span
                            title={prog.detail}
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 5,
                              fontSize: 11,
                              fontWeight: 600,
                              color: "#b91c1c",
                              background: "#fee2e2",
                              padding: "3px 9px",
                              borderRadius: 999,
                            }}
                          >
                            <XCircle size={12} />
                            Failed
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Shared Report Settings & Download */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: 14,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <h2 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", margin: 0 }}>
            2. Shared Settings for All Reports
          </h2>

          {/* Date Mode Tabs */}
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>
              Report Period
            </label>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 6,
                background: "#f1f5f9",
                padding: 4,
                borderRadius: 9,
                marginBottom: 10,
              }}
            >
              <button
                type="button"
                disabled={isRunning}
                onClick={() => setDateMode("monthly")}
                style={{
                  padding: "7px 0",
                  borderRadius: 7,
                  border: "none",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: isRunning ? "not-allowed" : "pointer",
                  background: dateMode === "monthly" ? "#ffffff" : "transparent",
                  color: dateMode === "monthly" ? "#0f172a" : "#64748b",
                  boxShadow: dateMode === "monthly" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                }}
              >
                Monthly
              </button>
              <button
                type="button"
                disabled={isRunning}
                onClick={() => setDateMode("custom")}
                style={{
                  padding: "7px 0",
                  borderRadius: 7,
                  border: "none",
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: isRunning ? "not-allowed" : "pointer",
                  background: dateMode === "custom" ? "#ffffff" : "transparent",
                  color: dateMode === "custom" ? "#0f172a" : "#64748b",
                  boxShadow: dateMode === "custom" ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
                }}
              >
                Custom Range
              </button>
            </div>

            {dateMode === "monthly" ? (
              <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 10 }}>
                <select
                  disabled={isRunning}
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(Number(e.target.value))}
                  style={{
                    height: 38,
                    padding: "0 10px",
                    borderRadius: 8,
                    border: "1px solid #cbd5e1",
                    fontSize: 13,
                    color: "#0f172a",
                    background: "#ffffff",
                  }}
                >
                  {REPORT_MONTHS.map((m) => (
                    <option key={m.value} value={m.value}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <select
                  disabled={isRunning}
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                  style={{
                    height: 38,
                    padding: "0 10px",
                    borderRadius: 8,
                    border: "1px solid #cbd5e1",
                    fontSize: 13,
                    color: "#0f172a",
                    background: "#ffffff",
                  }}
                >
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <span style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 4 }}>
                    Start Date
                  </span>
                  <input
                    type="date"
                    disabled={isRunning}
                    value={customStart}
                    onChange={(e) => setCustomStart(e.target.value)}
                    style={{
                      width: "100%",
                      height: 38,
                      padding: "0 10px",
                      borderRadius: 8,
                      border: "1px solid #cbd5e1",
                      fontSize: 12.5,
                      color: "#0f172a",
                    }}
                  />
                </div>
                <div>
                  <span style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 4 }}>
                    End Date
                  </span>
                  <input
                    type="date"
                    disabled={isRunning}
                    value={customEnd}
                    onChange={(e) => setCustomEnd(e.target.value)}
                    style={{
                      width: "100%",
                      height: 38,
                      padding: "0 10px",
                      borderRadius: 8,
                      border: "1px solid #cbd5e1",
                      fontSize: 12.5,
                      color: "#0f172a",
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Agency Branding */}
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>
              Agency / Managing Label
            </label>
            <select
              disabled={isRunning}
              value={selectedBranding}
              onChange={(e) => setSelectedBranding(e.target.value)}
              style={{
                width: "100%",
                height: 38,
                padding: "0 10px",
                borderRadius: 8,
                border: "1px solid #cbd5e1",
                fontSize: 13,
                color: "#0f172a",
                background: "#ffffff",
              }}
            >
              <option value="">None (Hide agency label)</option>
              {savedBrandingLabels.map((lbl) => (
                <option key={lbl} value={lbl}>
                  {lbl}
                </option>
              ))}
              <option value="custom">+ Custom Agency Name...</option>
            </select>

            {selectedBranding === "custom" && (
              <input
                type="text"
                disabled={isRunning}
                value={customBrandingText}
                onChange={(e) => setCustomBrandingText(e.target.value)}
                placeholder="e.g. Managed by RankVed Healthcare"
                style={{
                  marginTop: 8,
                  width: "100%",
                  height: 38,
                  padding: "0 12px",
                  borderRadius: 8,
                  border: "1px solid #cbd5e1",
                  fontSize: 13,
                  color: "#0f172a",
                }}
              />
            )}
          </div>

          {/* Columns Layout */}
          <div>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569", marginBottom: 6 }}>
              Posts Grid Layout
            </label>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {([2, 3] as const).map((col) => (
                <button
                  key={col}
                  type="button"
                  disabled={isRunning}
                  onClick={() => setColumns(col)}
                  style={{
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: `1.5px solid ${columns === col ? "#2563eb" : "#e2e8f0"}`,
                    background: columns === col ? "#eff6ff" : "#ffffff",
                    color: columns === col ? "#1d4ed8" : "#475569",
                    fontSize: 12.5,
                    fontWeight: 600,
                    cursor: isRunning ? "not-allowed" : "pointer",
                  }}
                >
                  {col} Columns {col === 2 ? "(Recommended)" : "(Compact)"}
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#475569" }}>
              Include in Every PDF
            </label>

            {[
              {
                label: "Include Generated Date in Report",
                checked: includeDate,
                onChange: setIncludeDate,
              },
              {
                label: "Include Customer Reviews & Ratings",
                checked: includeReviews,
                onChange: setIncludeReviews,
              },
              {
                label: "Include Performance & Search Insights",
                checked: includePerformance,
                onChange: setIncludePerformance,
              },
              {
                label: "Only Posts Published via Local Panda",
                checked: onlyAppPosts,
                onChange: setOnlyAppPosts,
              },
            ].map((item) => (
              <label
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 9,
                  cursor: isRunning ? "not-allowed" : "pointer",
                  userSelect: "none",
                }}
              >
                <input
                  type="checkbox"
                  disabled={isRunning}
                  checked={item.checked}
                  onChange={(e) => item.onChange(e.target.checked)}
                  style={{ width: 16, height: 16, accentColor: "#2563eb", cursor: "pointer" }}
                />
                <span style={{ fontSize: 13, color: "#334155", fontWeight: 500 }}>
                  {item.label}
                </span>
              </label>
            ))}
          </div>

          {/* Live Progress Bar */}
          {isRunning && (
            <div
              style={{
                padding: 14,
                borderRadius: 10,
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                  fontSize: 12.5,
                  fontWeight: 600,
                  color: "#0f172a",
                }}
              >
                <span>
                  Processing {activeIndex} / {totalToProcess}
                </span>
                <span>{progressPct}%</span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 7,
                  borderRadius: 999,
                  background: "#e2e8f0",
                  overflow: "hidden",
                  marginBottom: 6,
                }}
              >
                <div
                  style={{
                    width: `${progressPct}%`,
                    height: "100%",
                    background: "#2563eb",
                    transition: "width 0.25s ease",
                  }}
                />
              </div>
              <div style={{ fontSize: 11.5, color: "#64748b" }}>
                Current: <strong>{activeProfileName}</strong>
              </div>
            </div>
          )}

          {/* Error Notice */}
          {globalError && (
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 8,
                padding: 12,
                borderRadius: 9,
                background: "#fef2f2",
                border: "1px solid #fecaca",
                color: "#b91c1c",
                fontSize: 12.5,
              }}
            >
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
              <span>{globalError}</span>
            </div>
          )}

          {/* Completion Summary */}
          {summaryStats && !isRunning && (
            <div
              style={{
                padding: 14,
                borderRadius: 10,
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 700, color: "#166534" }}>
                Batch Complete: {summaryStats.done} PDF{summaryStats.done === 1 ? "" : "s"} ready
                {summaryStats.skipped > 0 ? `, ${summaryStats.skipped} skipped` : ""}
                {summaryStats.failed > 0 ? `, ${summaryStats.failed} failed` : ""}
              </div>

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {zipDownloadUrl && (
                  <button
                    type="button"
                    onClick={() => triggerZipDownload(zipDownloadUrl, zipFileName)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "7px 12px",
                      borderRadius: 8,
                      border: "none",
                      background: "#16a34a",
                      color: "#ffffff",
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    <Download size={14} />
                    Download ZIP Again
                  </button>
                )}

                {failedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => runBulkGeneration(failedIds)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "7px 12px",
                      borderRadius: 8,
                      border: "1px solid #fecaca",
                      background: "#ffffff",
                      color: "#b91c1c",
                      fontSize: 12.5,
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    <RotateCcw size={13} />
                    Retry Failed ({failedIds.length})
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Primary Action Button */}
          {!isRunning ? (
            <button
              type="button"
              disabled={selectedIds.length === 0}
              onClick={() => runBulkGeneration(selectedIds)}
              style={{
                width: "100%",
                height: 44,
                borderRadius: 10,
                border: "none",
                background: selectedIds.length === 0 ? "#cbd5e1" : "#2563eb",
                color: "#ffffff",
                fontSize: 14,
                fontWeight: 700,
                cursor: selectedIds.length === 0 ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <Download size={16} />
              Generate &amp; Download ZIP ({selectedIds.length} PDF{selectedIds.length === 1 ? "" : "s"})
            </button>
          ) : (
            <button
              type="button"
              onClick={handleCancel}
              style={{
                width: "100%",
                height: 44,
                borderRadius: 10,
                border: "1px solid #fecaca",
                background: "#fef2f2",
                color: "#b91c1c",
                fontSize: 13.5,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <Square size={14} />
              Stop Batch Generation
            </button>
          )}

          <p style={{ fontSize: 11.5, color: "#64748b", margin: 0, lineHeight: 1.5 }}>
            Each selected client is generated as its own A4 PDF with all post images embedded, then bundled into one ZIP file. Profiles with no data in the chosen period are skipped automatically.
          </p>
        </div>
      </div>
    </div>
  );
}
