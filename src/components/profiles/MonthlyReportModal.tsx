"use client";

import { useState, useEffect } from "react";
import { Loader2, X, FileDown, AlertCircle } from "lucide-react";
import { buildMonthlyReport, REPORT_MONTHS } from "@/lib/monthly-report-builder";

interface MonthlyReportModalProps {
  profileId: string;
  profileName: string;
  isOpen: boolean;
  onClose: () => void;
  logoUrl?: string;
  address?: string;
}

export function MonthlyReportModal({
  profileId,
  profileName,
  isOpen,
  onClose,
  logoUrl,
  address
}: MonthlyReportModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Default to current month and year
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState<number>(now.getMonth()); // 0-11
  const [selectedYear, setSelectedYear] = useState<number>(now.getFullYear());
  
  // Custom range states
  const [dateMode, setDateMode] = useState<"monthly" | "custom">("monthly");
  const thirtyDaysAgo = new Date();
  const formatDateString = (d: Date) => d.toISOString().split("T")[0];
  const [customStart, setCustomStart] = useState<string>(
    formatDateString(new Date(thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)))
  );
  const [customEnd, setCustomEnd] = useState<string>(formatDateString(now));

  const [savedBrandingLabels, setSavedBrandingLabels] = useState<string[]>([]);
  const [selectedBranding, setSelectedBranding] = useState<string>("");
  const [customBrandingText, setCustomBrandingText] = useState<string>("");
  const [includeDate, setIncludeDate] = useState(false);
  const [includeReviews, setIncludeReviews] = useState(false);
  const [includePerformance, setIncludePerformance] = useState(false);
  const [onlyAppPosts, setOnlyAppPosts] = useState(true);
  const [columns, setColumns] = useState<number>(2); // 2 or 3, default to 2

  const months = REPORT_MONTHS;

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 4 }, (_, i) => currentYear - 2 + i); // 2 years back, current year, 1 year ahead

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setLoading(false);

      if (typeof window !== "undefined") {
        const saved = localStorage.getItem("savedBrandingLabels");
        let labelsList = ["Managed by Local Panda GMB Manager", "Managed by Manjot (SunMacEdits)"];
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            if (Array.isArray(parsed)) {
              labelsList = parsed;
            }
          } catch (e) {
            console.error("Failed to parse savedBrandingLabels", e);
          }
        }
        setSavedBrandingLabels(labelsList);
        
        const lastSelected = localStorage.getItem("lastSelectedBranding") || labelsList[0] || "";
        setSelectedBranding(lastSelected);
        if (lastSelected === "custom") {
          setCustomBrandingText(localStorage.getItem("customBrandingText") || "");
        }
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDownload = async () => {
    setLoading(true);
    setError(null);

    let resolvedBranding = "";
    if (selectedBranding === "custom") {
      resolvedBranding = customBrandingText.trim();

      if (resolvedBranding && typeof window !== "undefined") {
        const newLabels = [...savedBrandingLabels];
        if (!newLabels.includes(resolvedBranding)) {
          newLabels.push(resolvedBranding);
          localStorage.setItem("savedBrandingLabels", JSON.stringify(newLabels));
          setSavedBrandingLabels(newLabels);
        }
        localStorage.setItem("lastSelectedBranding", "custom");
        localStorage.setItem("customBrandingText", resolvedBranding);
      }
    } else {
      resolvedBranding = selectedBranding;
      if (typeof window !== "undefined") {
        localStorage.setItem("lastSelectedBranding", selectedBranding);
      }
    }

    const result = await buildMonthlyReport({
      profileId,
      profileName,
      logoUrl,
      address,
      dateMode,
      selectedMonth,
      selectedYear,
      customStart,
      customEnd,
      columns: columns === 3 ? 3 : 2,
      includeDate,
      includeReviews,
      includePerformance,
      onlyAppPosts,
      resolvedBranding,
      forPdfCanvas: false,
    });

    if (!result.hasData || !result.html) {
      setError(result.errorMessage || result.emptyMessage || "No data found for the selected period.");
      setLoading(false);
      return;
    }

    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      setError("Pop-up blocked. Please allow pop-ups for this website to download the report.");
      setLoading(false);
      return;
    }

    printWindow.document.write(result.html);
    printWindow.document.close();
    setLoading(false);
    onClose();
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(15, 23, 42, 0.4)", backdropFilter: "blur(4px)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 9999, padding: 20
    }}>
      <div style={{
        background: "#fff", width: "100%", maxWidth: 460, borderRadius: 16,
        boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)",
        overflow: "hidden", display: "flex", flexDirection: "column",
        border: "1px solid #e2e8f0"
      }}>
        {/* Header */}
        <div style={{ padding: "18px 20px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <FileDown size={18} color="#2563eb" style={{ flexShrink: 0 }} />
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#0f172a", fontFamily: "inherit" }}>Download Performance Report</h3>
          </div>
          <button onClick={onClose} disabled={loading} style={{ background: "none", border: "none", cursor: "pointer", color: "#94a3b8" }}><X size={18} /></button>
        </div>

        {/* Content */}
        <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ padding: "10px 12px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8 }}>
            <p style={{ fontSize: 10, fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.05em" }}>Profile</p>
            <p style={{ fontSize: 14, fontWeight: 700, color: "#0f172a", marginTop: 2 }}>{profileName}</p>
          </div>

          {error && (
            <div style={{ padding: "10px 14px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, display: "flex", gap: 8, alignItems: "center" }}>
              <AlertCircle size={16} color="#dc2626" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: 12, color: "#dc2626", fontWeight: 500, margin: 0 }}>{error}</p>
            </div>
          )}

          {/* Date Mode Switcher */}
          <div style={{ display: "flex", background: "#f1f5f9", borderRadius: 8, padding: 3, gap: 4 }}>
            <button
              type="button"
              onClick={() => setDateMode("monthly")}
              style={{
                flex: 1, padding: "6px 12px", borderRadius: 6, border: "none", fontSize: 12, fontWeight: 700,
                background: dateMode === "monthly" ? "#fff" : "transparent",
                color: dateMode === "monthly" ? "#0f172a" : "#64748b",
                boxShadow: dateMode === "monthly" ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
                cursor: "pointer", transition: "all 0.15s"
              }}
            >
              Monthly Report
            </button>
            <button
              type="button"
              onClick={() => setDateMode("custom")}
              style={{
                flex: 1, padding: "6px 12px", borderRadius: 6, border: "none", fontSize: 12, fontWeight: 700,
                background: dateMode === "custom" ? "#fff" : "transparent",
                color: dateMode === "custom" ? "#0f172a" : "#64748b",
                boxShadow: dateMode === "custom" ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
                cursor: "pointer", transition: "all 0.15s"
              }}
            >
              Custom Range
            </button>
          </div>

          {dateMode === "monthly" ? (
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Month</label>
                <select
                  value={selectedMonth}
                  onChange={e => setSelectedMonth(Number(e.target.value))}
                  style={{ width: "100%", height: 38, padding: "0 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#fff", outline: "none", color: "#334155", fontWeight: 600 }}
                >
                  {months.map(m => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Year</label>
                <select
                  value={selectedYear}
                  onChange={e => setSelectedYear(Number(e.target.value))}
                  style={{ width: "100%", height: 38, padding: "0 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#fff", outline: "none", color: "#334155", fontWeight: 600 }}
                >
                  {years.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Columns</label>
                <select
                  value={columns}
                  onChange={e => setColumns(Number(e.target.value))}
                  style={{ width: "100%", height: 38, padding: "0 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#fff", outline: "none", color: "#334155", fontWeight: 600 }}
                >
                  <option value={2}>2 Cols</option>
                  <option value={3}>3 Cols</option>
                </select>
              </div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.1fr 0.8fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Start Date</label>
                <input
                  type="date"
                  value={customStart}
                  onChange={e => setCustomStart(e.target.value)}
                  style={{ width: "100%", height: 38, padding: "0 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#fff", outline: "none", color: "#334155", fontWeight: 600 }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>End Date</label>
                <input
                  type="date"
                  value={customEnd}
                  onChange={e => setCustomEnd(e.target.value)}
                  style={{ width: "100%", height: 38, padding: "0 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#fff", outline: "none", color: "#334155", fontWeight: 600 }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Columns</label>
                <select
                  value={columns}
                  onChange={e => setColumns(Number(e.target.value))}
                  style={{ width: "100%", height: 38, padding: "0 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#fff", outline: "none", color: "#334155", fontWeight: 600 }}
                >
                  <option value={2}>2 Cols</option>
                  <option value={3}>3 Cols</option>
                </select>
              </div>
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#475569", textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 6 }}>Branding Label / Managed By</label>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <select
                value={selectedBranding}
                onChange={e => {
                  const val = e.target.value;
                  setSelectedBranding(val);
                }}
                style={{ width: "100%", height: 38, padding: "0 10px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#fff", outline: "none", color: "#334155", fontWeight: 600 }}
              >
                <option value="">None / No Branding</option>
                {savedBrandingLabels.map(label => (
                  <option key={label} value={label}>{label}</option>
                ))}
                <option value="custom">Type Custom Label...</option>
              </select>

              {selectedBranding === "custom" && (
                <input
                  type="text"
                  placeholder="Type new branding name to save..."
                  value={customBrandingText}
                  onChange={e => setCustomBrandingText(e.target.value)}
                  style={{ width: "100%", height: 38, padding: "0 12px", borderRadius: 8, border: "1px solid #e2e8f0", fontSize: 13, background: "#fff", outline: "none", color: "#334155" }}
                />
              )}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
            {/* Custom Checkbox for Date */}
            <label 
              style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", userSelect: "none" }}
            >
              <input
                type="checkbox"
                checked={includeDate}
                onChange={e => setIncludeDate(e.target.checked)}
                style={{ position: "absolute", opacity: 0, width: 0, height: 0, pointerEvents: "none" }}
              />
              <div style={{
                width: 18,
                height: 18,
                borderRadius: 5,
                border: "2px solid",
                borderColor: includeDate ? "#2563eb" : "#cbd5e1",
                backgroundColor: includeDate ? "#2563eb" : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.15s",
                flexShrink: 0
              }}>
                {includeDate && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <span style={{ fontSize: 12.5, color: "#334155", fontWeight: 600 }}>
                Include Generated Date in Report
              </span>
            </label>

            {/* Custom Checkbox for Reviews */}
            <label 
              style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", userSelect: "none" }}
            >
              <input
                type="checkbox"
                checked={includeReviews}
                onChange={e => setIncludeReviews(e.target.checked)}
                style={{ position: "absolute", opacity: 0, width: 0, height: 0, pointerEvents: "none" }}
              />
              <div style={{
                width: 18,
                height: 18,
                borderRadius: 5,
                border: "2px solid",
                borderColor: includeReviews ? "#2563eb" : "#cbd5e1",
                backgroundColor: includeReviews ? "#2563eb" : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.15s",
                flexShrink: 0
              }}>
                {includeReviews && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <span style={{ fontSize: 12.5, color: "#334155", fontWeight: 600 }}>
                Include Customer Reviews & Ratings
              </span>
            </label>

            {/* Custom Checkbox for Performance */}
            <label 
              style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", userSelect: "none" }}
            >
              <input
                type="checkbox"
                checked={includePerformance}
                onChange={e => setIncludePerformance(e.target.checked)}
                style={{ position: "absolute", opacity: 0, width: 0, height: 0, pointerEvents: "none" }}
              />
              <div style={{
                width: 18,
                height: 18,
                borderRadius: 5,
                border: "2px solid",
                borderColor: includePerformance ? "#2563eb" : "#cbd5e1",
                backgroundColor: includePerformance ? "#2563eb" : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.15s",
                flexShrink: 0
              }}>
                {includePerformance && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <span style={{ fontSize: 12.5, color: "#334155", fontWeight: 600 }}>
                Include Performance & Search Insights
              </span>
            </label>

            {/* Custom Checkbox for App Only Posts Filter */}
            <label 
              style={{ display: "flex", alignItems: "flex-start", gap: 8, cursor: "pointer", userSelect: "none" }}
            >
              <input
                type="checkbox"
                checked={onlyAppPosts}
                onChange={e => setOnlyAppPosts(e.target.checked)}
                style={{ position: "absolute", opacity: 0, width: 0, height: 0, pointerEvents: "none" }}
              />
              <div style={{
                width: 18,
                height: 18,
                marginTop: 2,
                borderRadius: 5,
                border: "2px solid",
                borderColor: onlyAppPosts ? "#2563eb" : "#cbd5e1",
                backgroundColor: onlyAppPosts ? "#2563eb" : "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.15s",
                flexShrink: 0
              }}>
                {onlyAppPosts && (
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <div>
                <span style={{ fontSize: 12.5, color: "#334155", fontWeight: 600, display: "block" }}>
                  Only Include Posts Published by Local Panda GMB Manager
                </span>
                <span style={{ fontSize: 11, color: "#64748b", display: "block", marginTop: 1 }}>
                  Filters out posts uploaded directly by the client outside the app.
                </span>
              </div>
            </label>
          </div>

          <p style={{ fontSize: 11, color: "#94a3b8", lineHeight: 1.4, margin: 0 }}>
            This will fetch published posts (and optionally reviews or performance summary) directly from Google for the selected month and format them as cards with thumbnails.
          </p>
        </div>

        {/* Footer */}
        <div style={{ padding: "14px 20px", borderTop: "1px solid #f1f5f9", background: "#f8fafc", display: "flex", justifyContent: "flex-end", gap: 10 }}>
          <button
            onClick={onClose}
            disabled={loading}
            style={{ padding: "8px 16px", background: "none", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 12, fontWeight: 600, color: "#64748b", cursor: "pointer" }}
          >
            Cancel
          </button>
          <button
            onClick={handleDownload}
            disabled={loading}
            style={{ padding: "8px 20px", background: "#2563eb", color: "#fff", borderRadius: 8, border: "none", fontSize: 12, fontWeight: 700, cursor: loading ? "default" : "pointer", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 4px 10px rgba(37,99,235,0.2)" }}
          >
            {loading ? <Loader2 size={14} className="anim-spin" /> : <FileDown size={14} />}
            {loading ? "Generating..." : "Download Report"}
          </button>
        </div>
      </div>
    </div>
  );
}
