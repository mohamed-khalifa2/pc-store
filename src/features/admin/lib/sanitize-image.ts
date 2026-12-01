import "server-only";

import sharp from "sharp";

import { ADMIN_UPLOAD_ERRORS } from "@/features/admin/config/uploads";
import {
  adminFailure,
  adminSuccess,
  type AdminActionResult,
} from "@/features/admin/lib/action-result";

const RASTER_MIME_TYPES = new Set(["image/webp", "image/avif", "image/jpeg", "image/png"]);
const RASTER_OUTPUT = {
  "image/webp": { extension: "webp", contentType: "image/webp" },
  "image/avif": { extension: "avif", contentType: "image/avif" },
  "image/jpeg": { extension: "jpg", contentType: "image/jpeg" },
  "image/png": { extension: "png", contentType: "image/png" },
} as const;
const MAX_DIMENSION = 4096;

function baseName(name: string): string {
  const trimmed = name.replace(/\.[^.]+$/, "");
  const safe = trimmed.replace(/[^a-zA-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
  return safe || "image";
}

async function sanitizeRaster(file: File): Promise<AdminActionResult<File>> {
  const output = RASTER_OUTPUT[file.type as keyof typeof RASTER_OUTPUT];
  const input = Buffer.from(await file.arrayBuffer());

  try {
    const pipeline = sharp(input, { failOn: "warning", limitInputPixels: 64_000_000 }).rotate();
    const metadata = await pipeline.metadata();

    if (!metadata.width || !metadata.height) {
      return adminFailure<File>(ADMIN_UPLOAD_ERRORS.invalidType);
    }

    let normalized = pipeline.resize({
      width: MAX_DIMENSION,
      height: MAX_DIMENSION,
      fit: "inside",
      withoutEnlargement: true,
    });

    if (output.contentType === "image/webp") normalized = normalized.webp({ quality: 88 });
    if (output.contentType === "image/avif") normalized = normalized.avif({ quality: 60 });
    if (output.contentType === "image/jpeg")
      normalized = normalized.jpeg({ quality: 88, mozjpeg: true });
    if (output.contentType === "image/png") normalized = normalized.png({ compressionLevel: 9 });

    const { data, info } = await normalized.toBuffer({ resolveWithObject: true });
    const bytes = new Uint8Array(data);
    const blobPart: BlobPart = bytes as unknown as BlobPart;
    const sanitized = new File([blobPart], `${baseName(file.name)}.${output.extension}`, {
      type: info.format === "heif" ? "image/avif" : output.contentType,
      lastModified: Date.now(),
    });

    return adminSuccess("Image sanitized.", sanitized);
  } catch {
    return adminFailure<File>(ADMIN_UPLOAD_ERRORS.invalidType);
  }
}

async function sanitizeSvg(file: File): Promise<AdminActionResult<File>> {
  const raw = await file.text();
  const blocked =
    /<script[\s>]|javascript:|on[a-z]+\s*=|<foreignObject[\s>]|<iframe[\s>]|<object[\s>]|<embed[\s>]/i;
  if (blocked.test(raw)) return adminFailure<File>(ADMIN_UPLOAD_ERRORS.invalidType);

  const sanitized = new File([raw], `${baseName(file.name)}.svg`, {
    type: "image/svg+xml",
    lastModified: Date.now(),
  });
  return adminSuccess("Image sanitized.", sanitized);
}

export async function sanitizeImageFile(file: File): Promise<AdminActionResult<File>> {
  if (RASTER_MIME_TYPES.has(file.type)) return sanitizeRaster(file);
  if (file.type === "image/svg+xml") return sanitizeSvg(file);
  return adminFailure<File>(ADMIN_UPLOAD_ERRORS.invalidType);
}
