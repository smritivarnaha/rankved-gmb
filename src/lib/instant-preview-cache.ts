/**
 * instant-preview-cache.ts
 *
 * Keeps recently uploaded/edited post image previews in client memory so draft
 * and scheduled cards render in 0ms right after saving, and maps remote
 * Supabase images to lightweight cached WebP thumbnails.
 */

const MAX_CACHE_ENTRIES = 50;
const previewMap = new Map<string, string>();

export function setInstantPreview(postId: string, previewUrl: string | null | undefined) {
  if (!postId) return;
  if (!previewUrl) {
    previewMap.delete(postId);
    return;
  }
  if (previewMap.has(postId)) {
    previewMap.delete(postId);
  } else if (previewMap.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = previewMap.keys().next().value;
    if (oldestKey) previewMap.delete(oldestKey);
  }
  previewMap.set(postId, previewUrl);
}

export function getInstantPreview(postId: string): string | undefined {
  return previewMap.get(postId);
}

export function toThumbnailUrl(imageUrl?: string | null): string | null {
  if (!imageUrl) return null;
  if (
    imageUrl.startsWith("https://") &&
    (imageUrl.includes(".supabase.co/storage/v1/object/public/") ||
      imageUrl.includes(".supabase.in/storage/v1/object/public/"))
  ) {
    return `/api/posts/thumb?url=${encodeURIComponent(imageUrl)}`;
  }
  return imageUrl;
}

export function getCardImageSrc(post: { id: string; imageUrl?: string | null }): string | null {
  const local = previewMap.get(post.id);
  if (local) return local;
  return toThumbnailUrl(post.imageUrl);
}

export function primePostImageCache(
  postId: string,
  localPreviewUrl: string | null | undefined,
  remoteUrl?: string | null
) {
  setInstantPreview(postId, localPreviewUrl);
  if (typeof window !== "undefined" && remoteUrl) {
    const thumb = toThumbnailUrl(remoteUrl);
    if (thumb) {
      const img = new window.Image();
      img.decoding = "async";
      img.src = thumb;
    }
  }
}
