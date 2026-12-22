export const REPORT_MONTHS = [
  { value: 0, label: "January" },
  { value: 1, label: "February" },
  { value: 2, label: "March" },
  { value: 3, label: "April" },
  { value: 4, label: "May" },
  { value: 5, label: "June" },
  { value: 6, label: "July" },
  { value: 7, label: "August" },
  { value: 8, label: "September" },
  { value: 9, label: "October" },
  { value: 10, label: "November" },
  { value: 11, label: "December" },
];

export interface MonthlyReportOptions {
  profileId: string;
  profileName: string;
  logoUrl?: string | null;
  address?: string | null;
  dateMode: "monthly" | "custom";
  selectedMonth: number;
  selectedYear: number;
  customStart: string;
  customEnd: string;
  columns: 2 | 3;
  includeDate: boolean;
  includeReviews: boolean;
  includePerformance: boolean;
  onlyAppPosts: boolean;
  resolvedBranding: string;
  /** When true, omits floating print bar, uses same-origin proxy for all supported image hosts, and optimizes CSS for html2canvas PDF capture */
  forPdfCanvas?: boolean;
}

export interface MonthlyReportResult {
  hasData: boolean;
  emptyMessage?: string;
  errorMessage?: string;
  html?: string;
  fileNameBase: string;
  rangeValue: string;
  counts: {
    posts: number;
    reviews: number;
    views: number;
    calls: number;
    directions: number;
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function sanitizeFileName(name: string): string {
  return name
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 70) || "GMB_Report";
}

function proxyMediaUrl(url: string | undefined | null, profileId: string, forPdfCanvas: boolean): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("data:") || trimmed.startsWith("blob:")) return trimmed;

  let targetUrl = trimmed;
  if (targetUrl.startsWith("gbp:")) {
    targetUrl = targetUrl.replace("gbp:", "");
  }

  const origin = typeof window !== "undefined" ? window.location.origin : "";

  if (targetUrl.startsWith("/")) {
    return `${origin}${targetUrl}`;
  }

  if (targetUrl.includes("maps.googleapis.com") || targetUrl.includes("places.googleapis.com")) {
    return targetUrl;
  }

  const isGoogle = targetUrl.includes("google") || targetUrl.includes("googleapis.com");
  const isSupabase = targetUrl.includes("supabase.co");

  // For PDF canvas capture, proxy Supabase URLs too so html2canvas receives 100% same-origin images
  if (isGoogle || (forPdfCanvas && isSupabase)) {
    return `${origin}/api/proxy/media?url=${encodeURIComponent(targetUrl)}&profileId=${profileId}`;
  }

  return targetUrl;
}

function findMatchingAppPost(googlePost: any, appPosts: any[]): any | null {
  if (!appPosts || appPosts.length === 0) return null;

  const gpName = (googlePost.name || "").trim();
  const gpId = gpName ? gpName.split("/").pop() : "";
  const gpSummary = (googlePost.summary || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
  const gpMediaUrl = googlePost.media?.[0]?.googleUrl || "";

  for (const appPost of appPosts) {
    if (appPost.gbpPostName && gpName && appPost.gbpPostName === gpName) {
      return appPost;
    }
    const appId = appPost.gbpPostName ? appPost.gbpPostName.split("/").pop() : (appPost.gbpPostId || "");
    if (gpId && appId && (gpId === appId || gpName.includes(appId))) {
      return appPost;
    }
    const appSummary = (appPost.summary || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
    if (gpSummary && appSummary) {
      if (gpSummary === appSummary) return appPost;
      if (gpSummary.length >= 20 && appSummary.length >= 20) {
        if (gpSummary.includes(appSummary.slice(0, 30)) || appSummary.includes(gpSummary.slice(0, 30))) {
          return appPost;
        }
      }
    }
    if (appPost.imageUrl && gpMediaUrl && appPost.imageUrl === gpMediaUrl) {
      return appPost;
    }
  }

  return null;
}

export async function buildMonthlyReport(options: MonthlyReportOptions): Promise<MonthlyReportResult> {
  const {
    profileId,
    profileName,
    logoUrl,
    address,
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
    forPdfCanvas = false,
  } = options;

  const rangeValue = dateMode === "monthly"
    ? `${REPORT_MONTHS[selectedMonth].label} ${selectedYear}`
    : `${new Date(customStart).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })} - ${new Date(customEnd).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}`;

  const fileNameBase = `${sanitizeFileName(profileName)}_${sanitizeFileName(rangeValue)}_GMB_Report`;

  let posts: any[] = [];
  let fetchedFromGoogle = false;
  let localAppPosts: any[] = [];

  // Always fetch local app DB posts to verify authorship and provide fallback images
  try {
    const localRes = await fetch(`/api/posts?profileId=${profileId}&t=${Date.now()}`, { cache: "no-store" });
    if (localRes.ok) {
      const localData = await localRes.json();
      localAppPosts = (localData.data || []).filter((p: any) => p.status === "PUBLISHED");
    }
  } catch (e) {
    console.warn("Could not fetch local app posts:", e);
  }

  // 1. Try fetching from Google Live API
  try {
    const res = await fetch(`/api/profiles/${profileId}/google-posts?pageSize=100&t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const googlePosts = data.data || [];
      fetchedFromGoogle = true;

      if (onlyAppPosts) {
        posts = googlePosts.filter((gp: any) => Boolean(findMatchingAppPost(gp, localAppPosts)));

        for (const ap of localAppPosts) {
          const alreadyIn = posts.some((p: any) => Boolean(findMatchingAppPost(p, [ap])));
          if (!alreadyIn) {
            posts.push({
              name: ap.gbpPostName || ap.id,
              summary: ap.summary,
              createTime: ap.publishedAt || ap.createdAt,
              publishedAt: ap.publishedAt,
              media: ap.imageUrl ? [{ googleUrl: ap.imageUrl }] : [],
              imageUrl: ap.imageUrl,
              callToAction: ap.ctaType && ap.ctaType !== "NONE" ? { actionType: ap.ctaType, url: ap.ctaUrl } : null,
              state: "LIVE",
              status: "PUBLISHED",
            });
          }
        }
      } else {
        posts = googlePosts;
      }
    }
  } catch (e) {
    console.warn("Network error fetching Google Live Feed, attempting local DB fallback...", e);
  }

  // 2. Fall back to local DB if Google fetch failed
  if (!fetchedFromGoogle || posts.length === 0) {
    if (localAppPosts.length > 0) {
      posts = localAppPosts.map((ap: any) => ({
        name: ap.gbpPostName || ap.id,
        summary: ap.summary,
        createTime: ap.publishedAt || ap.createdAt,
        publishedAt: ap.publishedAt,
        media: ap.imageUrl ? [{ googleUrl: ap.imageUrl }] : [],
        imageUrl: ap.imageUrl,
        callToAction: ap.ctaType && ap.ctaType !== "NONE" ? { actionType: ap.ctaType, url: ap.ctaUrl } : null,
        state: "LIVE",
        status: "PUBLISHED",
      }));
    } else if (!fetchedFromGoogle && !includeReviews && !includePerformance) {
      return {
        hasData: false,
        errorMessage: "Failed to load posts from Google and Local Database.",
        fileNameBase,
        rangeValue,
        counts: { posts: 0, reviews: 0, views: 0, calls: 0, directions: 0 },
      };
    }
  }

  // 3. Filter published posts for the chosen range
  const filteredPosts = posts.filter((post: any) => {
    const dateVal = post.createTime || post.publishedAt || post.createdAt;
    if (!dateVal) return false;

    const dateObj = new Date(dateVal);
    const isLive = post.state ? post.state === "LIVE" : post.status === "PUBLISHED";

    if (dateMode === "custom") {
      const start = new Date(`${customStart}T00:00:00`);
      const end = new Date(`${customEnd}T23:59:59.999`);
      return dateObj >= start && dateObj <= end && isLive;
    } else {
      return dateObj.getMonth() === selectedMonth && dateObj.getFullYear() === selectedYear && isLive;
    }
  });

  // 4. Sort posts by date newest first
  filteredPosts.sort((a, b) => {
    const dateA = new Date(a.createTime || a.publishedAt || a.createdAt).getTime();
    const dateB = new Date(b.createTime || b.publishedAt || b.createdAt).getTime();
    return dateB - dateA;
  });

  // 5. Fetch reviews if checked
  let reviewsHtml = "";
  let filteredReviewsCount = 0;
  if (includeReviews) {
    try {
      const res = await fetch(`/api/profiles/${profileId}/reviews?t=${Date.now()}`, { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        const allReviews = data.data || [];

        const filteredReviews = allReviews.filter((r: any) => {
          if (!r.createTime) return false;
          const dateObj = new Date(r.createTime);
          if (dateMode === "custom") {
            const start = new Date(`${customStart}T00:00:00`);
            const end = new Date(`${customEnd}T23:59:59.999`);
            return dateObj >= start && dateObj <= end;
          } else {
            return dateObj.getMonth() === selectedMonth && dateObj.getFullYear() === selectedYear;
          }
        });

        filteredReviews.sort((a: any, b: any) => new Date(b.createTime).getTime() - new Date(a.createTime).getTime());
        filteredReviewsCount = filteredReviews.length;

        if (filteredReviews.length > 0) {
          reviewsHtml = filteredReviews
            .map((r: any) => {
              const reviewDate = new Date(r.createTime).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              });

              const starCount =
                r.starRating === "FIVE" ? 5
                : r.starRating === "FOUR" ? 4
                : r.starRating === "THREE" ? 3
                : r.starRating === "TWO" ? 2
                : r.starRating === "ONE" ? 1
                : typeof r.starRating === "number" ? r.starRating : 5;
              const stars = "★".repeat(starCount) + "☆".repeat(5 - starCount);

              let replyHtml = "";
              if (r.reviewReply && r.reviewReply.comment) {
                replyHtml = `
                  <div class="review-reply">
                    <p class="reply-title">Owner Response</p>
                    <p>${escapeHtmlText(r.reviewReply.comment)}</p>
                  </div>
                `;
              }

              const commentHtml = r.comment ? `<p class="review-comment">"${escapeHtmlText(r.comment)}"</p>` : "";

              return `
                <div class="review-card page-break">
                  <div class="review-header">
                    <span class="reviewer-name">${escapeHtmlText(r.reviewer?.displayName || "Anonymous")}</span>
                    <span class="review-stars">${stars}</span>
                  </div>
                  <span class="review-date">${reviewDate}</span>
                  ${commentHtml}
                  ${replyHtml}
                </div>
              `;
            })
            .join("");
        }
      }
    } catch (err) {
      console.error("Failed to fetch reviews for report:", err);
    }
  }

  // 5.5 Fetch performance & keywords if checked
  let performanceHtml = "";
  let perfViews = 0;
  let perfCalls = 0;
  let perfDirections = 0;

  if (includePerformance) {
    try {
      const queryParams =
        dateMode === "custom"
          ? `start=${customStart}&end=${customEnd}`
          : `month=${selectedMonth}&year=${selectedYear}`;

      const [perfRes, kwRes] = await Promise.all([
        fetch(`/api/profiles/${profileId}/performance?${queryParams}&t=${Date.now()}`, { cache: "no-store" }),
        fetch(`/api/profiles/${profileId}/keywords?${queryParams}&t=${Date.now()}`, { cache: "no-store" }),
      ]);

      let keywords: any[] = [];

      if (perfRes.ok) {
        const perfData = await perfRes.json();
        const rawPerf = perfData.data || [];
        rawPerf.forEach((item: any) => {
          (item.dailyMetricTimeSeries || []).forEach((series: any) => {
            const metric: string = series.dailyMetric || "";
            const sum = (series.timeSeries?.datedValues || []).reduce(
              (acc: number, valPoint: any) => acc + (parseInt(valPoint.value) || 0),
              0
            );
            if (metric.includes("IMPRESSIONS")) {
              perfViews += sum;
            } else if (metric.includes("CALL_CLICKS")) {
              perfCalls += sum;
            } else if (metric.includes("DIRECTION")) {
              perfDirections += sum;
            }
          });
        });
      }

      if (kwRes.ok) {
        const kwData = await kwRes.json();
        keywords = kwData.data || [];
      }

      const topKeywords = keywords.slice(0, 10);
      let keywordsRows = "";
      if (topKeywords.length > 0) {
        keywordsRows = topKeywords
          .map((kw: any, index: number) => {
            const displayCount = kw.belowThreshold ? `&lt;${kw.count}` : kw.count.toLocaleString();
            return `
              <tr>
                <td><span class="kw-rank">${index + 1}</span> ${escapeHtmlText(kw.keyword || "")}</td>
                <td style="text-align: right; font-weight: 700;">${displayCount}</td>
              </tr>
            `;
          })
          .join("");
      } else {
        keywordsRows = `
          <tr>
            <td colspan="2" style="text-align: center; color: var(--text-muted); padding: 20px;">No keyword searches reported for this period.</td>
          </tr>
        `;
      }

      let startDate: Date;
      let endDate: Date;
      if (dateMode === "custom") {
        startDate = new Date(`${customStart}T00:00:00`);
        endDate = new Date(`${customEnd}T00:00:00`);
      } else {
        startDate = new Date(selectedYear, selectedMonth, 1);
        const lastDayOfMonth = new Date(selectedYear, selectedMonth + 1, 0);
        const now = new Date();
        const lagDate = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
        if (selectedYear === now.getFullYear() && selectedMonth === now.getMonth()) {
          endDate = lagDate < startDate ? startDate : lagDate;
        } else {
          endDate = lastDayOfMonth;
        }
      }

      const startStr = startDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      const endStr = endDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      const perfPeriodStr = `${startStr} - ${endStr}`;

      performanceHtml = `
        <div class="performance-section">
          <h2 class="performance-title">Performance &amp; Search Insights</h2>
          <p class="performance-period" style="font-size: 12.5px; color: var(--text-muted); font-weight: 600; margin-top: -18px; margin-bottom: 24px;">Reporting Period: ${perfPeriodStr}</p>
          <div class="perf-metrics-grid page-break">
            <div class="perf-metric-card">
              <p class="perf-val">${perfViews.toLocaleString()}</p>
              <p class="perf-lbl">Search &amp; Map Views</p>
            </div>
            <div class="perf-metric-card">
              <p class="perf-val">${perfCalls.toLocaleString()}</p>
              <p class="perf-lbl">Call Clicks</p>
            </div>
            <div class="perf-metric-card">
              <p class="perf-val">${perfDirections.toLocaleString()}</p>
              <p class="perf-lbl">Direction Requests</p>
            </div>
          </div>

          <div class="keywords-box page-break">
            <h3 class="keywords-subtitle">Top Search Queries Used to Find You</h3>
            <table class="keywords-table">
              <thead>
                <tr>
                  <th>Keyword / Search Query</th>
                  <th style="text-align: right;">Impressions</th>
                </tr>
              </thead>
              <tbody>
                ${keywordsRows}
              </tbody>
            </table>
          </div>

          <div class="perf-notice-box page-break">
            <p class="perf-notice-title">Performance Data Notice</p>
            <p class="perf-notice-text">
              Google Business Profile reports absolute view impressions (total search and map occurrences) via the API, which will typically be higher than the "Unique Viewers" displayed on the web dashboard. Finalized performance metrics are subject to a standard 3-to-4 day API latency.
            </p>
          </div>
        </div>
      `;
    } catch (err) {
      console.error("Failed to fetch performance data for report:", err);
    }
  }

  // Check if we have any data to output
  const hasAnyPerformance = includePerformance && (perfViews > 0 || perfCalls > 0 || perfDirections > 0 || Boolean(performanceHtml));
  if (filteredPosts.length === 0 && (!includeReviews || filteredReviewsCount === 0) && !hasAnyPerformance) {
    const displayRange = dateMode === "custom" ? `${customStart} to ${customEnd}` : `${REPORT_MONTHS[selectedMonth].label} ${selectedYear}`;
    return {
      hasData: false,
      emptyMessage: `No posts, reviews or performance data found for ${displayRange}.`,
      fileNameBase,
      rangeValue,
      counts: {
        posts: 0,
        reviews: 0,
        views: 0,
        calls: 0,
        directions: 0,
      },
    };
  }

  const rangeLabel = dateMode === "monthly" ? "Report Month" : "Report Range";
  const selectedMonthLabel = REPORT_MONTHS[selectedMonth].label;
  const reportDateStr = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  // Stats strip
  const statsCount = 2 + (includeReviews ? 1 : 0) + (includePerformance ? 2 : 0) + (!includeReviews && !includePerformance ? 1 : 0);
  const statsCols = statsCount === 4 ? 2 : 3;
  let statsHtml = `
    <div class="stat-card">
      <p class="stat-value">${filteredPosts.length}</p>
      <p class="stat-label">Published Posts</p>
    </div>
    <div class="stat-card">
      <p class="stat-value" style="font-size: ${dateMode === "custom" ? "13px" : "20px"}; line-height: ${dateMode === "custom" ? "1.5" : "1.1"}; padding: ${dateMode === "custom" ? "6px 0" : "0"};">${rangeValue}</p>
      <p class="stat-label">${rangeLabel}</p>
    </div>
  `;

  if (includeReviews) {
    statsHtml += `
      <div class="stat-card">
        <p class="stat-value">${filteredReviewsCount}</p>
        <p class="stat-label">Reviews Received</p>
      </div>
    `;
  }

  if (includePerformance) {
    statsHtml += `
      <div class="stat-card">
        <p class="stat-value">${perfViews.toLocaleString()}</p>
        <p class="stat-label">Total Views</p>
      </div>
      <div class="stat-card">
        <p class="stat-value">${(perfCalls + perfDirections).toLocaleString()}</p>
        <p class="stat-label">Interactions</p>
      </div>
    `;
  }

  if (!includeReviews && !includePerformance) {
    statsHtml += `
      <div class="stat-card">
        <p class="stat-value">${fetchedFromGoogle ? "Google Feed" : "Local Sync"}</p>
        <p class="stat-label">Data Source</p>
      </div>
    `;
  }

  // Generate posts HTML
  const postsHtml = filteredPosts
    .map((post: any) => {
      const dateVal = post.createTime || post.publishedAt || post.createdAt;
      const postDateFormatted = new Date(dateVal).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });

      const matchedAppPost = findMatchingAppPost(post, localAppPosts);
      const rawCandidates: string[] = [];
      const addCandidate = (candidate?: string | null) => {
        const resolved = proxyMediaUrl(candidate, profileId, forPdfCanvas);
        if (resolved && !rawCandidates.includes(resolved)) {
          rawCandidates.push(resolved);
        }
      };

      const mediaItem = post.media && post.media.length > 0 ? post.media[0] : null;
      if (mediaItem?.googleUrl) addCandidate(mediaItem.googleUrl);
      if (mediaItem?.sourceUrl) addCandidate(mediaItem.sourceUrl);
      if (post.imageUrl) addCandidate(post.imageUrl);
      if (matchedAppPost?.imageUrl) addCandidate(matchedAppPost.imageUrl);

      const rawGoogleUrl = (mediaItem?.googleUrl || "").replace(/^gbp:/, "").trim();
      if (!forPdfCanvas && rawGoogleUrl.includes("googleusercontent.com") && !rawCandidates.includes(rawGoogleUrl)) {
        rawCandidates.push(rawGoogleUrl);
      }

      const imageUrl = rawCandidates[0] || "";
      const fallbackUrls = rawCandidates.slice(1);

      let ctaHtml = "";
      const cta = post.callToAction || (post.ctaType ? { actionType: post.ctaType, url: post.ctaUrl } : null);
      if (cta && cta.actionType && cta.actionType !== "NONE") {
        const ctaLabel = cta.actionType.replace(/_/g, " ");
        ctaHtml = `
          <div class="post-cta">
            <span class="cta-label">${escapeHtmlText(ctaLabel)}</span>
          </div>
        `;
      }

      const fallbackAttr = fallbackUrls.length > 0
        ? ` data-fallbacks="${escapeHtmlAttr(JSON.stringify(fallbackUrls))}"`
        : "";
      const imgOnError = "var fb=this.getAttribute('data-fallbacks');if(fb){try{var arr=JSON.parse(fb);if(arr.length){var nxt=arr.shift();this.setAttribute('data-fallbacks',JSON.stringify(arr));this.src=nxt;return;}}catch(e){}}this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.style.display='flex';";
      const imageBlock = imageUrl
        ? `<div class="post-image-container"><img src="${escapeHtmlAttr(imageUrl)}" crossorigin="anonymous" referrerpolicy="no-referrer" class="post-image" alt="Post thumbnail"${fallbackAttr} onerror="${imgOnError}" /><div class="post-image-placeholder" style="display:none;"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><circle cx="10" cy="13" r="2"/><path d="m20 17-1.11-1.11a2 2 0 0 0-2.83 0L13 19"/></svg></div></div>`
        : `<div class="post-image-container"><div class="post-image-placeholder"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/><line x1="10" x2="8" y1="9" y2="9"/></svg></div></div>`;

      const rawSummary = (post.summary || "No description provided.").trim();
      const displaySummary =
        forPdfCanvas && rawSummary.length > 115
          ? `${rawSummary.slice(0, 112).trim()}...`
          : rawSummary;

      return `
        <div class="post-card page-break">
          ${imageBlock}
          <div class="post-card-body">
            <div class="post-card-header">
              <span class="post-date">${postDateFormatted}</span>
              <span class="post-status-badge">Live</span>
            </div>
            <p class="post-description">${escapeHtmlText(displaySummary)}</p>
            ${ctaHtml}
          </div>
        </div>
      `;
    })
    .join("");

  // Avatar character for logo fallback (skip leading emojis/symbols so "✅ ISHA..." uses "I")
  const alphaInitial = (profileName || "").replace(/[^a-zA-Z0-9]/g, "").charAt(0).toUpperCase();
  const logoChar = alphaInitial || (profileName ? profileName.charAt(0).toUpperCase() : "G");
  const proxiedLogo = logoUrl ? proxyMediaUrl(logoUrl, profileId, forPdfCanvas) : "";
  const logoBlock = proxiedLogo
    ? `<img src="${escapeHtmlAttr(proxiedLogo)}" crossorigin="anonymous" referrerpolicy="no-referrer" class="logo-image" alt="Profile Logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="logo-avatar" style="display:none;">${logoChar}</div>`
    : `<div class="logo-avatar">${logoChar}</div>`;

  const subtitleText =
    dateMode === "custom"
      ? `${rangeValue} GMB Update Report`
      : `${selectedMonthLabel} ${selectedYear} GMB Update Report`;

  const floatingBarHtml = forPdfCanvas
    ? ""
    : `
      <div class="floating-bar">
        <div class="floating-info">
          <div class="logo-container" style="width: 38px; height: 38px; border-radius: 8px; margin: 0;">
            ${logoBlock}
          </div>
          <div>
            <p class="floating-title">${escapeHtmlText(profileName)}</p>
            <p class="floating-subtitle">${escapeHtmlText(subtitleText)}</p>
          </div>
        </div>
        <div class="floating-actions">
          <button class="btn-close" onclick="window.close()">Close</button>
          <button class="btn-print" onclick="window.print()">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="m9 15 3 3 3-3"/></svg>
            Save as PDF / Print
          </button>
        </div>
      </div>
    `;

  const autoPrintScript = forPdfCanvas
    ? ""
    : `
      <script>
        window.focus();
        setTimeout(() => {
          window.print();
        }, 800);
      </script>
    `;

  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${escapeHtmlText(profileName)} - GMB Update Report (${escapeHtmlText(rangeValue)})</title>
      <style>
        ${forPdfCanvas ? "" : "@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');"}

        :root {
          --bg-body: ${forPdfCanvas ? "#ffffff" : "#f8fafc"};
          --text-main: #0f172a;
          --text-muted: #64748b;
          --border-color: #1e293b;
          --border-light: #e2e8f0;
          --primary-color: #2563eb;
          --card-bg: #ffffff;
          --badge-green-bg: #d1fae5;
          --badge-green-text: #065f46;
          --font-sans: ${forPdfCanvas ? 'Arial, "Segoe UI", Helvetica, sans-serif' : "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"};
          --font-heading: ${forPdfCanvas ? 'Arial, "Segoe UI", Helvetica, sans-serif' : "'Outfit', sans-serif"};
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: var(--font-sans);
          color: var(--text-main);
          background-color: var(--bg-body);
          line-height: 1.5;
          padding-top: ${forPdfCanvas ? "0" : "80px"};
          padding-bottom: ${forPdfCanvas ? "0" : "60px"};
        }

        .floating-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 70px;
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 40px;
          z-index: 10000;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          color: white;
        }

        .floating-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .floating-title {
          font-size: 15px;
          font-weight: 700;
          font-family: 'Outfit', sans-serif;
        }

        .floating-subtitle {
          font-size: 12px;
          color: rgba(255, 255, 255, 0.6);
        }

        .floating-actions {
          display: flex;
          gap: 12px;
        }

        .btn-print {
          height: 40px;
          padding: 0 20px;
          background-color: var(--primary-color);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
          transition: all 0.2s;
        }

        .btn-print:hover {
          background-color: #1d4ed8;
          transform: translateY(-1px);
        }

        .btn-close {
          height: 40px;
          padding: 0 16px;
          background-color: rgba(255, 255, 255, 0.1);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
        }

        .btn-close:hover {
          background-color: rgba(255, 255, 255, 0.15);
        }

        .report-container {
          max-width: ${forPdfCanvas ? "960px" : "1020px"};
          width: ${forPdfCanvas ? "960px" : "auto"};
          margin: 0 auto;
          padding: ${forPdfCanvas ? "28px 32px" : "40px"};
          background: var(--card-bg);
          border: ${forPdfCanvas ? "none" : "1px solid var(--border-light)"};
          border-radius: ${forPdfCanvas ? "0" : "20px"};
          box-shadow: ${forPdfCanvas ? "none" : "0 10px 30px rgba(0, 0, 0, 0.03)"};
        }

        .report-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 2px dashed var(--border-light);
          padding-bottom: 26px;
          margin-bottom: 26px;
          gap: 20px;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 18px;
        }

        .logo-container {
          width: 70px;
          height: 70px;
          border-radius: 12px;
          border: 1.5px solid var(--border-light);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background-color: #eff6ff;
          flex-shrink: 0;
        }

        .logo-image {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          display: block;
        }

        .logo-avatar {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 28px;
          font-weight: 700;
          line-height: 1;
          color: var(--primary-color);
          font-family: var(--font-heading);
        }

        .header-meta {
          min-width: 0;
          flex: 1;
        }

        .profile-name {
          font-size: ${forPdfCanvas ? "21px" : "25px"};
          font-weight: 700;
          color: var(--text-main);
          font-family: var(--font-heading);
          line-height: 1.32;
          letter-spacing: 0;
          word-spacing: 0;
          overflow-wrap: break-word;
        }

        .report-subtitle {
          font-size: 14.5px;
          font-weight: 700;
          color: var(--primary-color);
          margin-top: 5px;
          font-family: var(--font-heading);
          line-height: 1.35;
        }

        .profile-address {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 4px;
          line-height: 1.45;
          ${forPdfCanvas
            ? "white-space: normal; overflow: visible; max-width: 540px;"
            : "white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 480px;"}
        }

        .header-right {
          text-align: right;
          flex-shrink: 0;
        }

        .stats-strip {
          display: grid;
          gap: 16px;
          margin-bottom: 36px;
        }

        .stat-card {
          background-color: #fafafa;
          border: 1px solid var(--border-light);
          border-radius: 12px;
          padding: 16px 20px;
          text-align: center;
        }

        .stat-value {
          font-size: 22px;
          font-weight: 700;
          color: var(--text-main);
          font-family: var(--font-heading);
          line-height: 1.2;
        }

        .stat-label {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-top: 4px;
        }

        .posts-grid {
          display: grid;
          grid-template-columns: repeat(${columns}, 1fr);
          gap: 24px;
        }

        .post-card {
          background: var(--card-bg);
          border: 1.5px solid var(--border-color);
          border-radius: 8px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: none;
          height: ${columns === 2 ? "380px" : "315px"};
        }

        .post-image-container {
          height: ${columns === 2 ? "236px" : "180px"};
          width: 100%;
          background: #f8fafc;
          position: relative;
          overflow: hidden;
          border-bottom: 1.5px solid var(--border-color);
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .post-image {
          max-width: 100%;
          max-height: 100%;
          width: auto;
          height: auto;
          display: block;
          background: #f8fafc;
        }

        .post-image-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #cbd5e1;
          background-color: #f1f5f9;
        }

        .post-card-body {
          padding: 14px;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .post-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .post-date {
          font-size: 10.5px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .post-status-badge {
          font-size: 8px;
          font-weight: 800;
          color: var(--badge-green-text);
          background-color: var(--badge-green-bg);
          padding: 2.5px 7px;
          border-radius: 5px;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .post-description {
          font-size: 12.5px;
          color: #334155;
          line-height: 1.5;
          font-weight: 500;
          ${forPdfCanvas
            ? "display: block; overflow: visible; height: auto;"
            : "display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; height: 40px;"}
          margin: 0;
        }

        .post-cta {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 4px 8px;
          background: #f1f5f9;
          border-radius: 6px;
          width: fit-content;
          margin-top: auto;
        }

        .cta-label {
          font-size: 9px;
          font-weight: 700;
          color: #475569;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .reviews-section {
          margin-top: 44px;
          border-top: 2px dashed var(--border-light);
          padding-top: 34px;
        }

        .reviews-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--text-main);
          font-family: var(--font-heading);
          margin-bottom: 22px;
          letter-spacing: 0;
        }

        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 20px;
        }

        .review-card {
          background: var(--card-bg);
          border: 1.5px solid var(--border-color);
          border-radius: 8px;
          padding: 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          box-shadow: none;
        }

        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }

        .reviewer-name {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
          font-family: var(--font-heading);
        }

        .review-stars {
          color: #fbbf24;
          font-size: 14px;
          letter-spacing: 2px;
        }

        .review-date {
          font-size: 10px;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          font-weight: 600;
        }

        .review-comment {
          font-size: 12.5px;
          color: #475569;
          line-height: 1.6;
          font-style: italic;
          margin-top: 4px;
        }

        .review-reply {
          margin-top: 12px;
          padding: 12px 14px;
          background: #f0fdf4;
          border: 1.5px solid var(--border-color);
          border-radius: 6px;
          font-size: 12px;
          color: #166534;
          line-height: 1.5;
        }

        .reply-title {
          font-weight: 800;
          text-transform: uppercase;
          font-size: 9px;
          letter-spacing: 0.08em;
          margin-bottom: 4px;
          color: #15803d;
        }

        .performance-section {
          margin-top: 44px;
          border-top: 2px dashed var(--border-light);
          padding-top: 34px;
        }

        .performance-title {
          font-size: 20px;
          font-weight: 700;
          color: var(--text-main);
          font-family: var(--font-heading);
          margin-bottom: 24px;
          letter-spacing: 0;
        }

        .perf-metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 28px;
        }

        .perf-metric-card {
          background-color: var(--card-bg);
          border: 1.5px solid var(--border-color);
          border-radius: 8px;
          padding: 20px;
          text-align: center;
        }

        .perf-val {
          font-size: 26px;
          font-weight: 700;
          color: var(--text-main);
          font-family: var(--font-heading);
          line-height: 1.2;
        }

        .perf-lbl {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-top: 6px;
        }

        .keywords-box {
          background-color: var(--card-bg);
          border: 1.5px solid var(--border-color);
          border-radius: 8px;
          padding: 24px;
        }

        .keywords-subtitle {
          font-size: 15px;
          font-weight: 700;
          color: var(--text-main);
          font-family: var(--font-heading);
          margin-bottom: 18px;
        }

        .keywords-table {
          width: 100%;
          border-collapse: collapse;
        }

        .keywords-table th {
          text-align: left;
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding-bottom: 12px;
          border-bottom: 1.5px solid var(--border-color);
        }

        .keywords-table td {
          font-size: 13px;
          color: var(--text-main);
          font-weight: 600;
          padding: 12px 0;
          border-bottom: 1px solid var(--border-light);
        }

        .kw-rank {
          color: var(--text-muted);
          margin-right: 6px;
          font-weight: 700;
          font-size: 11px;
        }

        .perf-notice-box {
          margin-top: 24px;
          background-color: #f8fafc;
          border: 1.5px solid var(--border-color);
          border-radius: 8px;
          padding: 16px 20px;
          text-align: left;
        }

        .perf-notice-title {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-main);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          margin-bottom: 6px;
          font-family: var(--font-heading);
        }

        .perf-notice-text {
          font-size: 11.5px;
          color: var(--text-muted);
          line-height: 1.65;
          font-weight: 500;
          margin: 0;
        }

        @media print {
          body {
            padding-top: 0;
            padding-bottom: 0;
            background-color: white;
          }
          .floating-bar {
            display: none;
          }
          .report-container {
            border: none;
            box-shadow: none;
            padding: 0;
            max-width: 100%;
          }
          .page-break {
            page-break-inside: avoid;
            break-inside: avoid;
          }
          .stats-strip {
            margin-bottom: 35px;
          }
          .posts-grid {
            display: grid !important;
            grid-template-columns: repeat(${columns}, 1fr) !important;
            gap: 28px !important;
          }
          .post-card {
            border: 1.5px solid #000 !important;
            height: ${columns === 2 ? "380px" : "310px"} !important;
          }
          .post-image-container {
            border-bottom: 1.5px solid #000 !important;
            height: ${columns === 2 ? "240px" : "180px"} !important;
          }
          .reviews-grid {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 18px !important;
          }
          .review-card,
          .review-reply,
          .perf-metric-card,
          .keywords-box,
          .perf-notice-box {
            border: 1.5px solid #000 !important;
          }
          .keywords-table th {
            border-bottom: 1.5px solid #000 !important;
          }
          .perf-notice-box {
            background-color: #fff !important;
          }
        }
      </style>
    </head>
    <body>
      ${floatingBarHtml}

      <div class="report-container">
        <div class="report-header">
          <div class="header-left">
            <div class="logo-container">
              ${logoBlock}
            </div>
            <div class="header-meta">
              <h1 class="profile-name">${escapeHtmlText(profileName)}</h1>
              <p class="report-subtitle">${escapeHtmlText(subtitleText)}</p>
              ${address ? `<p class="profile-address">${escapeHtmlText(address)}</p>` : ""}
            </div>
          </div>
          <div class="header-right">
            ${resolvedBranding ? `<p class="report-branding" style="font-size: 13.5px; font-weight: 700; color: var(--text-muted); font-family: var(--font-heading);">${escapeHtmlText(resolvedBranding)}</p>` : ""}
            ${includeDate ? `<p class="report-generated" style="font-size: 11px; color: var(--text-muted); margin-top: 4px; font-family: var(--font-sans);">Generated: ${reportDateStr}</p>` : ""}
          </div>
        </div>

        <div class="stats-strip" style="grid-template-columns: repeat(${statsCols}, 1fr);">
          ${statsHtml}
        </div>

        ${postsHtml ? `<div class="posts-grid">${postsHtml}</div>` : ""}

        ${performanceHtml}

        ${reviewsHtml ? `
          <div class="reviews-section">
            <h2 class="reviews-title">Customer Reviews &amp; Ratings</h2>
            <div class="reviews-grid">
              ${reviewsHtml}
            </div>
          </div>
        ` : ""}
      </div>

      ${autoPrintScript}
    </body>
    </html>
  `;

  return {
    hasData: true,
    html,
    fileNameBase,
    rangeValue,
    counts: {
      posts: filteredPosts.length,
      reviews: filteredReviewsCount,
      views: perfViews,
      calls: perfCalls,
      directions: perfDirections,
    },
  };
}
