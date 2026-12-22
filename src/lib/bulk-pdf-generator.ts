"use client";

import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

const REPORT_WIDTH_PX = 960;
const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const MARGIN_MM = 8;
const PRINTABLE_WIDTH_MM = A4_WIDTH_MM - MARGIN_MM * 2; // 194mm
const PRINTABLE_HEIGHT_MM = A4_HEIGHT_MM - MARGIN_MM * 2; // 281mm
const PAGE_HEIGHT_PX = Math.floor((REPORT_WIDTH_PX * PRINTABLE_HEIGHT_MM) / PRINTABLE_WIDTH_MM); // ~1390px

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read image blob"));
    reader.readAsDataURL(blob);
  });
}

async function fetchImageAsDataUrl(url: string, timeoutMs = 12000): Promise<string | null> {
  if (!url) return null;
  if (url.startsWith("data:")) return url;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const isSameOrigin = typeof window !== "undefined" && url.startsWith(window.location.origin);
    const res = await fetch(url, {
      credentials: isSameOrigin ? "same-origin" : "omit",
      mode: isSameOrigin ? "same-origin" : "cors",
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const blob = await res.blob();
    if (!blob || blob.size === 0) return null;
    return await blobToDataUrl(blob);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function waitForImgElement(img: HTMLImageElement, timeoutMs = 6000): Promise<boolean> {
  return new Promise((resolve) => {
    if (img.complete && img.naturalWidth > 0) {
      resolve(true);
      return;
    }
    let settled = false;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      img.onload = null;
      img.onerror = null;
      resolve(ok);
    };
    const timer = setTimeout(() => finish(img.complete && img.naturalWidth > 0), timeoutMs);
    img.onload = () => finish(img.naturalWidth > 0);
    img.onerror = () => finish(false);
  });
}

/**
 * Guarantees every <img> inside the iframe is downloaded as a local data: URL
 * (using the fallback chain if the primary URL fails) so html2canvas never
 * produces missing, broken, or CORS-tainted blank images.
 */
async function inlineAllImages(doc: Document): Promise<void> {
  const imgs = Array.from(doc.querySelectorAll("img"));
  if (imgs.length === 0) return;

  // Process in small batches of 4 so we don't overwhelm the proxy
  const batchSize = 4;
  for (let i = 0; i < imgs.length; i += batchSize) {
    const batch = imgs.slice(i, i + batchSize);
    await Promise.all(
      batch.map(async (img) => {
        const primarySrc = img.getAttribute("src") || "";
        let fallbacks: string[] = [];
        const fbAttr = img.getAttribute("data-fallbacks");
        if (fbAttr) {
          try {
            const parsed = JSON.parse(fbAttr);
            if (Array.isArray(parsed)) fallbacks = parsed;
          } catch {
            // ignore
          }
        }

        const candidates = [primarySrc, ...fallbacks].filter(Boolean);
        // Disable inline onerror while we manage the fallback chain deterministically
        img.removeAttribute("onerror");

        let loaded = false;
        for (const candidate of candidates) {
          const dataUrl = await fetchImageAsDataUrl(candidate);
          if (dataUrl) {
            img.src = dataUrl;
            const ok = await waitForImgElement(img);
            if (ok) {
              loaded = true;
              break;
            }
          }
        }

        if (!loaded) {
          img.style.display = "none";
          const placeholder = img.nextElementSibling as HTMLElement | null;
          if (placeholder) {
            placeholder.style.display = "flex";
          }
        }
      })
    );
  }
}

/**
 * Pushes grid rows and key cards past A4 page boundaries so no post card,
 * review card, or metrics block gets sliced in half across PDF pages.
 */
function applySmartPageBreaks(container: HTMLElement): void {
  const getRelativeRect = (el: HTMLElement) => {
    const cRect = container.getBoundingClientRect();
    const eRect = el.getBoundingClientRect();
    return {
      top: eRect.top - cRect.top,
      bottom: eRect.bottom - cRect.top,
      height: eRect.height,
    };
  };

  const pushIfStraddling = (elements: HTMLElement[]) => {
    if (elements.length === 0) return;
    const firstRect = getRelativeRect(elements[0]);
    const maxBottom = Math.max(...elements.map((el) => getRelativeRect(el).bottom));
    const blockHeight = maxBottom - firstRect.top;

    // Don't try to push elements taller than an entire page
    if (blockHeight >= PAGE_HEIGHT_PX - 20) return;

    const startPage = Math.floor(firstRect.top / PAGE_HEIGHT_PX);
    const endPage = Math.floor((maxBottom - 1) / PAGE_HEIGHT_PX);

    if (endPage > startPage) {
      const nextPageTop = (startPage + 1) * PAGE_HEIGHT_PX;
      const delta = Math.ceil(nextPageTop - firstRect.top + 16);
      for (const el of elements) {
        const currentMt = parseFloat(window.getComputedStyle(el).marginTop || "0") || 0;
        el.style.marginTop = `${currentMt + delta}px`;
      }
    }
  };

  // 1. Group post cards by row (same top coordinate within 6px)
  const postCards = Array.from(container.querySelectorAll<HTMLElement>(".post-card"));
  const postRows: HTMLElement[][] = [];
  for (const card of postCards) {
    const top = getRelativeRect(card).top;
    const lastRow = postRows[postRows.length - 1];
    if (lastRow && Math.abs(getRelativeRect(lastRow[0]).top - top) < 8) {
      lastRow.push(card);
    } else {
      postRows.push([card]);
    }
  }
  for (const row of postRows) {
    pushIfStraddling(row);
  }

  // 2. Performance blocks
  const perfBlocks = [
    container.querySelector<HTMLElement>(".performance-section .performance-title"),
    container.querySelector<HTMLElement>(".perf-metrics-grid"),
    container.querySelector<HTMLElement>(".keywords-box"),
    container.querySelector<HTMLElement>(".perf-notice-box"),
  ].filter((el): el is HTMLElement => Boolean(el));
  for (const block of perfBlocks) {
    pushIfStraddling([block]);
  }

  // 3. Reviews title + review rows
  const reviewsTitle = container.querySelector<HTMLElement>(".reviews-title");
  if (reviewsTitle) {
    pushIfStraddling([reviewsTitle]);
  }
  const reviewCards = Array.from(container.querySelectorAll<HTMLElement>(".review-card"));
  const reviewRows: HTMLElement[][] = [];
  for (const card of reviewCards) {
    const top = getRelativeRect(card).top;
    const lastRow = reviewRows[reviewRows.length - 1];
    if (lastRow && Math.abs(getRelativeRect(lastRow[0]).top - top) < 8) {
      lastRow.push(card);
    } else {
      reviewRows.push([card]);
    }
  }
  for (const row of reviewRows) {
    pushIfStraddling(row);
  }
}

/**
 * Renders a complete report HTML string into a multi-page A4 PDF Blob.
 */
export async function renderReportHtmlToPdfBlob(html: string): Promise<Blob> {
  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.left = "-10000px";
  iframe.style.top = "0";
  iframe.style.width = `${REPORT_WIDTH_PX}px`;
  iframe.style.height = "1600px";
  iframe.style.border = "0";
  iframe.style.opacity = "0";
  iframe.style.pointerEvents = "none";
  iframe.setAttribute("aria-hidden", "true");
  document.body.appendChild(iframe);

  try {
    const iframeDoc = iframe.contentDocument;
    const iframeWin = iframe.contentWindow;
    if (!iframeDoc || !iframeWin) {
      throw new Error("Could not initialize offscreen PDF renderer.");
    }

    iframeDoc.open();
    iframeDoc.write(html);
    iframeDoc.close();

    // Wait briefly for initial DOM + stylesheet parse
    await new Promise((r) => setTimeout(r, 150));

    // Wait for web fonts if available
    if (iframeDoc.fonts && iframeDoc.fonts.ready) {
      await Promise.race([
        iframeDoc.fonts.ready,
        new Promise((r) => setTimeout(r, 2500)),
      ]);
    }

    // Download & inline all images as data: URLs with full fallback chain
    await inlineAllImages(iframeDoc);

    const container = iframeDoc.querySelector<HTMLElement>(".report-container");
    if (!container) {
      throw new Error("Report container missing from generated HTML.");
    }

    // Apply smart page-break spacing so cards don't split across pages
    applySmartPageBreaks(container);

    // Resize iframe to full rendered height so html2canvas sees everything
    const totalHeight = Math.max(container.scrollHeight, container.offsetHeight);
    iframe.style.height = `${totalHeight + 60}px`;
    await new Promise((r) => setTimeout(r, 80));

    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    const totalPages = Math.max(1, Math.ceil(totalHeight / PAGE_HEIGHT_PX));

    for (let pageIdx = 0; pageIdx < totalPages; pageIdx++) {
      const sliceY = pageIdx * PAGE_HEIGHT_PX;
      const sliceHeight = Math.min(PAGE_HEIGHT_PX, totalHeight - sliceY);
      if (sliceHeight <= 10) break;

      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        width: REPORT_WIDTH_PX,
        height: sliceHeight,
        windowWidth: REPORT_WIDTH_PX,
        x: 0,
        y: sliceY,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.9);
      const renderedHeightMm = (sliceHeight * PRINTABLE_WIDTH_MM) / REPORT_WIDTH_PX;

      if (pageIdx > 0) {
        pdf.addPage();
      }
      pdf.addImage(
        imgData,
        "JPEG",
        MARGIN_MM,
        MARGIN_MM,
        PRINTABLE_WIDTH_MM,
        Math.min(renderedHeightMm, PRINTABLE_HEIGHT_MM),
        undefined,
        "FAST"
      );
    }

    return pdf.output("blob");
  } finally {
    if (iframe.parentNode) {
      iframe.parentNode.removeChild(iframe);
    }
  }
}
