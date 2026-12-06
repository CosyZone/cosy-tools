/** 压缩档位：轻度只重新打包，均衡 / 强力会重编码内嵌的 JPEG 图片。 */
export type CompressionLevel = "light" | "balanced" | "strong";

export interface CompressionProfile {
  readonly level: CompressionLevel;
  /** 图片最长边上限（像素）；null 表示不重编码图片。 */
  readonly maxImageDimension: number | null;
  /** 重编码后的 JPEG 质量（0–1）；null 表示不重编码图片。 */
  readonly jpegQuality: number | null;
}

export const compressionProfiles: Record<CompressionLevel, CompressionProfile> = {
  light: { level: "light", maxImageDimension: null, jpegQuality: null },
  balanced: { level: "balanced", maxImageDimension: 2000, jpegQuality: 0.72 },
  strong: { level: "strong", maxImageDimension: 1300, jpegQuality: 0.5 },
};

export function parseCompressionLevel(value: string | null | undefined): CompressionLevel | null {
  return value === "light" || value === "balanced" || value === "strong" ? value : null;
}

/** 一个图像 XObject 的可读摘要，只保留判定是否可重编码所需的字段。 */
export interface EmbeddedImage {
  /** 去掉前导斜杠的过滤器名，按声明顺序。 */
  readonly filters: readonly string[];
  readonly width: number;
  readonly height: number;
  /** 去掉前导斜杠的颜色空间名；数组形式（如 ICCBased）记为 null。 */
  readonly colorSpace: string | null;
  /** 带 SMask / Mask / ImageMask 的图不能直接转成 JPEG。 */
  readonly hasTransparency: boolean;
  /** 带 Decode / DecodeParms 时浏览器解码结果与 PDF 语义可能不一致。 */
  readonly hasDecodeParams: boolean;
  readonly byteLength: number;
}

export type ImageSkipReason =
  | "disabled"
  | "not-jpeg"
  | "transparency"
  | "unsupported-color-space"
  | "decode-params"
  | "too-small"
  | "invalid-size";

export type ImagePlan =
  | { readonly ok: true; readonly width: number; readonly height: number; readonly grayscale: boolean }
  | { readonly ok: false; readonly reason: ImageSkipReason };

/** 小于这个字节数的图片重编码收益可以忽略。 */
const MIN_IMAGE_BYTES = 1024;

export function computeTargetSize(
  width: number,
  height: number,
  maxDimension: number,
): { width: number; height: number } {
  if (!Number.isFinite(maxDimension) || maxDimension <= 0) return { width, height };
  const longest = Math.max(width, height);
  if (longest <= maxDimension) return { width, height };
  const scale = maxDimension / longest;
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}

export function planImageRecompression(
  image: EmbeddedImage,
  profile: CompressionProfile,
): ImagePlan {
  if (profile.maxImageDimension === null || profile.jpegQuality === null) {
    return { ok: false, reason: "disabled" };
  }
  if (image.filters.length !== 1 || image.filters[0] !== "DCTDecode") {
    return { ok: false, reason: "not-jpeg" };
  }
  if (image.hasTransparency) return { ok: false, reason: "transparency" };
  if (image.hasDecodeParams) return { ok: false, reason: "decode-params" };
  if (image.colorSpace !== "DeviceRGB" && image.colorSpace !== "DeviceGray") {
    return { ok: false, reason: "unsupported-color-space" };
  }
  if (!Number.isSafeInteger(image.width) || !Number.isSafeInteger(image.height)) {
    return { ok: false, reason: "invalid-size" };
  }
  if (image.width < 1 || image.height < 1) return { ok: false, reason: "invalid-size" };
  if (image.byteLength < MIN_IMAGE_BYTES) return { ok: false, reason: "too-small" };

  const target = computeTargetSize(image.width, image.height, profile.maxImageDimension);
  // 浏览器重编码出的 JPEG 恒为三通道，灰度图必须同步改写颜色空间。
  return { ok: true, ...target, grayscale: image.colorSpace === "DeviceGray" };
}

export interface CompressionResult {
  readonly bytes: Uint8Array;
  /** 候选结果不比原文件小时回退到原文件。 */
  readonly keptOriginal: boolean;
  readonly savedBytes: number;
}

export function chooseOutput(original: Uint8Array, candidate: Uint8Array): CompressionResult {
  if (candidate.length >= original.length) {
    return { bytes: original, keptOriginal: true, savedBytes: 0 };
  }
  return { bytes: candidate, keptOriginal: false, savedBytes: original.length - candidate.length };
}

/** 节省的百分比，保留一位小数；没有变小时返回 0。 */
export function savedPercentage(before: number, after: number): number {
  if (!Number.isFinite(before) || !Number.isFinite(after) || before <= 0 || after >= before) return 0;
  return Math.round(((before - after) / before) * 1000) / 10;
}

export function compressedFileName(fileName: string): string {
  const baseName = fileName.replace(/\.pdf$/i, "") || "document";
  return `${baseName}-compressed.pdf`;
}

export function formatByteSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
