export interface PdfSplitSegment {
  readonly index: number;
  readonly startPage: number;
  readonly endPage: number;
}

export type PdfSplitPointError =
  | { readonly kind: "invalid-token"; readonly token: string }
  | { readonly kind: "out-of-range"; readonly page: number; readonly pageCount: number };

/** Parse comma, whitespace, and full-width comma separated cut points. */
export function parseCutPoints(
  text: string,
  pageCount: number,
): { ok: true; points: number[] } | { ok: false; error: PdfSplitPointError } {
  const tokens = text
    .replace(/[，、]/g, ",")
    .trim()
    .split(/[\s,]+/)
    .filter(Boolean);
  const points = new Set<number>();

  for (const token of tokens) {
    if (!/^\d+$/.test(token)) {
      return { ok: false, error: { kind: "invalid-token", token } };
    }
    const page = Number(token);
    if (!Number.isSafeInteger(page) || page < 1 || page >= pageCount) {
      return { ok: false, error: { kind: "out-of-range", page, pageCount } };
    }
    points.add(page);
  }

  return { ok: true, points: [...points].sort((a, b) => a - b) };
}

export function buildSegments(pageCount: number, cutPoints: readonly number[]): PdfSplitSegment[] {
  if (!Number.isSafeInteger(pageCount) || pageCount < 1) return [];

  const points = [...new Set(cutPoints)]
    .filter((page) => Number.isSafeInteger(page) && page >= 1 && page < pageCount)
    .sort((a, b) => a - b);
  const segments: PdfSplitSegment[] = [];
  let startPage = 1;

  for (const cutPoint of points) {
    segments.push({ index: segments.length + 1, startPage, endPage: cutPoint });
    startPage = cutPoint + 1;
  }
  segments.push({ index: segments.length + 1, startPage, endPage: pageCount });
  return segments;
}

export function splitFileName(fileName: string, index: number): string {
  const baseName = fileName.replace(/\.pdf$/i, "") || "document";
  return `${baseName}-part-${index}.pdf`;
}
