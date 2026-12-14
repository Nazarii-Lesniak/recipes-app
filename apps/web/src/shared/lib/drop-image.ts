import { RECIPE_LIMITS } from "@recipes/domain";
import { validateImageFile } from "./compress-image";

const EXTENSION_BY_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

function isAcceptedImageUrl(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("data:image/")
  );
}

function extractImageUrlFromDataTransfer(dataTransfer: DataTransfer): string | null {
  const uriList = dataTransfer.getData("text/uri-list");
  if (uriList) {
    for (const rawLine of uriList.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      if (isAcceptedImageUrl(line)) {
        return line;
      }
    }
  }

  const html = dataTransfer.getData("text/html");
  if (html) {
    const match = html.match(/<img[^>]+src\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s>]+))/i);
    const rawSrc = (match?.[1] ?? match?.[2] ?? match?.[3] ?? "").replace(/&amp;/g, "&").trim();
    if (rawSrc && isAcceptedImageUrl(rawSrc)) {
      return rawSrc;
    }
  }

  const plain = dataTransfer.getData("text/plain")?.trim();
  if (plain && isAcceptedImageUrl(plain)) {
    return plain;
  }

  return null;
}

function buildFileName(url: string, mimeType: string): string {
  const ext = EXTENSION_BY_MIME[mimeType] ?? "png";
  if (url.startsWith("data:")) {
    return `dropped-image.${ext}`;
  }
  try {
    const pathname = new URL(url).pathname;
    const segment = pathname.split("/").pop()?.trim();
    if (segment && /\.[a-z0-9]+$/i.test(segment)) {
      return segment;
    }
  } catch {
    // Fall back to default filename
  }
  return `dropped-image.${ext}`;
}

export async function extractImageFileFromDataTransfer(
  dataTransfer: DataTransfer,
): Promise<File | null> {
  if (dataTransfer.files && dataTransfer.files.length > 0) {
    const file = dataTransfer.files[0];
    const validation = validateImageFile(file);
    if (!validation.ok) {
      throw new Error(
        validation.reason === "file_too_large"
          ? `Image exceeds maximum size of ${Math.round(RECIPE_LIMITS.maxImageBytes / (1024 * 1024))} MB.`
          : "Unsupported image format. Please use JPEG, PNG, WebP, or AVIF.",
      );
    }
    return file;
  }

  const imageUrl = extractImageUrlFromDataTransfer(dataTransfer);
  if (!imageUrl) {
    return null;
  }

  let response: Response;
  try {
    response = await fetch(imageUrl);
  } catch {
    throw new Error("Could not fetch dropped image URL (possibly blocked by CORS).");
  }

  if (!response.ok) {
    throw new Error(`Failed to fetch dropped image (HTTP ${response.status}).`);
  }

  const blob = await response.blob();
  const mimeType = blob.type.split(";")[0]?.trim().toLowerCase() ?? "";
  const validation = validateImageFile({ type: mimeType, size: blob.size });
  if (!validation.ok) {
    throw new Error(
      validation.reason === "file_too_large"
        ? `Image exceeds maximum size of ${Math.round(RECIPE_LIMITS.maxImageBytes / (1024 * 1024))} MB.`
        : "Dropped URL did not return a supported image format (JPEG, PNG, WebP, or AVIF).",
    );
  }

  return new File([blob], buildFileName(imageUrl, mimeType), { type: mimeType });
}
