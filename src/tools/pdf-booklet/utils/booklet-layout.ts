export interface BookletSheet {
  readonly index: number;
  readonly front: readonly [number | null, number | null];
  readonly back: readonly [number | null, number | null];
}

export interface Rectangle {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface PagePlacement extends Rectangle {
  readonly sourceWidth: number;
  readonly sourceHeight: number;
}

/** The printable page size used by the first booklet mode, in PDF points. */
export const A4_LANDSCAPE = {
  width: 841.8898,
  height: 595.2756,
} as const;

export const MILLIMETERS_TO_POINTS = 72 / 25.4;

export function millimetersToPoints(millimeters: number): number {
  return millimeters * MILLIMETERS_TO_POINTS;
}

export function paddedPageCount(pageCount: number): number {
  if (!Number.isSafeInteger(pageCount) || pageCount < 1) return 0;
  return Math.ceil(pageCount / 4) * 4;
}

/**
 * Build the classic saddle-stitch booklet order.
 * Page numbers are one-based; null represents a padding page.
 */
export function buildBookletSheets(pageCount: number): BookletSheet[] {
  const total = paddedPageCount(pageCount);
  if (!total) return [];

  const sheets: BookletSheet[] = [];
  for (let sheet = 0; sheet < total / 4; sheet += 1) {
    sheets.push({
      index: sheet + 1,
      front: [pageOrBlank(total - sheet * 2, pageCount), pageOrBlank(1 + sheet * 2, pageCount)],
      back: [pageOrBlank(2 + sheet * 2, pageCount), pageOrBlank(total - 1 - sheet * 2, pageCount)],
    });
  }
  return sheets;
}

function pageOrBlank(page: number, pageCount: number): number | null {
  return page > pageCount ? null : page;
}

export function getBookletSlotRectangles(
  paper: Rectangle,
  margin: number,
  gutter: number,
): readonly [Rectangle, Rectangle] | null {
  const contentWidth = paper.width - margin * 2 - gutter;
  const contentHeight = paper.height - margin * 2;
  if (contentWidth <= 0 || contentHeight <= 0) return null;

  const slotWidth = contentWidth / 2;
  return [
    { x: margin, y: margin, width: slotWidth, height: contentHeight },
    { x: margin + slotWidth + gutter, y: margin, width: slotWidth, height: contentHeight },
  ];
}

export function fitPageInRectangle(
  sourceWidth: number,
  sourceHeight: number,
  rectangle: Rectangle,
): PagePlacement {
  const scale = Math.min(rectangle.width / sourceWidth, rectangle.height / sourceHeight);
  const width = sourceWidth * scale;
  const height = sourceHeight * scale;
  return {
    x: rectangle.x + (rectangle.width - width) / 2,
    y: rectangle.y + (rectangle.height - height) / 2,
    width,
    height,
    sourceWidth,
    sourceHeight,
  };
}

export function bookletFileName(fileName: string): string {
  const baseName = fileName.replace(/\.pdf$/i, "") || "document";
  return `${baseName}-booklet.pdf`;
}
