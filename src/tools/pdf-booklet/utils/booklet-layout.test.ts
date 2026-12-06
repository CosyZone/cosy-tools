import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { Rectangle } from "./booklet-layout.ts";
import {
  A4_LANDSCAPE,
  buildBookletSheets,
  bookletFileName,
  fitPageInRectangle,
  getBookletSlotRectangles,
  MILLIMETERS_TO_POINTS,
  millimetersToPoints,
  paddedPageCount,
} from "./booklet-layout.ts";

// A4_LANDSCAPE 只声明了尺寸，排版时按原点 (0, 0) 补成一个完整矩形。
const A4_SHEET: Rectangle = {
  x: 0,
  y: 0,
  width: A4_LANDSCAPE.width,
  height: A4_LANDSCAPE.height,
};

describe("millimetersToPoints", () => {
  it("converts millimeters to PDF points", () => {
    assert.ok(Math.abs(millimetersToPoints(25.4) - 72) < 10 ** -6 / 2);
    assert.strictEqual(millimetersToPoints(0), 0);
    assert.ok(Math.abs(MILLIMETERS_TO_POINTS - 72 / 25.4) < 10 ** -10 / 2);
  });

  it("scales linearly and keeps the sign", () => {
    assert.ok(Math.abs(millimetersToPoints(10) - 10 * MILLIMETERS_TO_POINTS) < 10 ** -10 / 2);
    assert.ok(Math.abs(millimetersToPoints(-5) - -5 * MILLIMETERS_TO_POINTS) < 10 ** -10 / 2);
  });
});

describe("paddedPageCount", () => {
  it("rounds up to a multiple of four", () => {
    assert.strictEqual(paddedPageCount(1), 4);
    assert.strictEqual(paddedPageCount(4), 4);
    assert.strictEqual(paddedPageCount(5), 8);
    assert.strictEqual(paddedPageCount(8), 8);
    assert.strictEqual(paddedPageCount(9), 12);
  });

  it("returns zero for invalid or non-positive page counts", () => {
    assert.strictEqual(paddedPageCount(0), 0);
    assert.strictEqual(paddedPageCount(-3), 0);
    assert.strictEqual(paddedPageCount(1.5), 0);
    assert.strictEqual(paddedPageCount(Number.NaN), 0);
    assert.strictEqual(paddedPageCount(Number.POSITIVE_INFINITY), 0);
  });
});

describe("buildBookletSheets", () => {
  it("builds a single sheet for a four-page document", () => {
    assert.deepStrictEqual(buildBookletSheets(4), [
      { index: 1, front: [4, 1], back: [2, 3] },
    ]);
  });

  it("builds the classic saddle-stitch order for eight pages", () => {
    assert.deepStrictEqual(buildBookletSheets(8), [
      { index: 1, front: [8, 1], back: [2, 7] },
      { index: 2, front: [6, 3], back: [4, 5] },
    ]);
  });

  it("marks padding pages as blank", () => {
    assert.deepStrictEqual(buildBookletSheets(5), [
      { index: 1, front: [null, 1], back: [2, null] },
      { index: 2, front: [null, 3], back: [4, 5] },
    ]);
  });

  it("returns an empty list for invalid page counts", () => {
    assert.deepStrictEqual(buildBookletSheets(0), []);
    assert.deepStrictEqual(buildBookletSheets(-1), []);
    assert.deepStrictEqual(buildBookletSheets(Number.NaN), []);
  });
});

describe("getBookletSlotRectangles", () => {
  it("splits the A4 landscape sheet into two slots", () => {
    const slots = getBookletSlotRectangles(A4_SHEET, 10, 5);
    assert.notStrictEqual(slots, null);
    const contentWidth = A4_LANDSCAPE.width - 20 - 5;
    const contentHeight = A4_LANDSCAPE.height - 20;
    assert.deepStrictEqual(slots?.[0], {
      x: 10,
      y: 10,
      width: contentWidth / 2,
      height: contentHeight,
    });
    assert.ok(Math.abs(slots?.[1].x - (10 + contentWidth / 2 + 5)) < 10 ** -10 / 2);
    assert.strictEqual(slots?.[1].y, 10);
    assert.ok(Math.abs(slots?.[1].width - contentWidth / 2) < 10 ** -10 / 2);
    assert.strictEqual(slots?.[1].height, contentHeight);
  });

  it("returns null when the margins leave no room", () => {
    assert.strictEqual(getBookletSlotRectangles(A4_SHEET, 300, 0), null);
    assert.strictEqual(
      getBookletSlotRectangles({ x: 0, y: 0, width: 100, height: 10 }, 10, 0),
    null);
  });

  it("returns null when the gutter alone consumes the whole width", () => {
    assert.strictEqual(
      getBookletSlotRectangles({ x: 0, y: 0, width: 100, height: 100 }, 0, 100),
    null);
  });

  it("accepts a zero margin and zero gutter", () => {
    const slots = getBookletSlotRectangles(A4_SHEET, 0, 0);
    assert.notStrictEqual(slots, null);
    assert.strictEqual(slots?.[0].x, 0);
    assert.ok(Math.abs(slots?.[0].width - A4_LANDSCAPE.width / 2) < 10 ** -10 / 2);
    assert.ok(Math.abs(slots?.[1].x - A4_LANDSCAPE.width / 2) < 10 ** -10 / 2);
  });
});

describe("fitPageInRectangle", () => {
  it("scales the page down to fit the slot and centers it", () => {
    const placement = fitPageInRectangle(100, 200, { x: 0, y: 0, width: 100, height: 100 });
    assert.ok(Math.abs(placement.width - 50) < 10 ** -10 / 2);
    assert.ok(Math.abs(placement.height - 100) < 10 ** -10 / 2);
    assert.ok(Math.abs(placement.x - 25) < 10 ** -10 / 2);
    assert.ok(Math.abs(placement.y - 0) < 10 ** -10 / 2);
    assert.strictEqual(placement.sourceWidth, 100);
    assert.strictEqual(placement.sourceHeight, 200);
  });

  it("scales the page up when the slot is larger", () => {
    const placement = fitPageInRectangle(50, 50, { x: 10, y: 20, width: 200, height: 100 });
    assert.ok(Math.abs(placement.width - 100) < 10 ** -10 / 2);
    assert.ok(Math.abs(placement.height - 100) < 10 ** -10 / 2);
    assert.ok(Math.abs(placement.x - 60) < 10 ** -10 / 2);
    assert.ok(Math.abs(placement.y - 20) < 10 ** -10 / 2);
  });

  it("keeps the aspect ratio of the source page", () => {
    const placement = fitPageInRectangle(300, 150, { x: 0, y: 0, width: 400, height: 400 });
    assert.ok(Math.abs(placement.width / placement.height - 2) < 10 ** -10 / 2);
  });
});

describe("bookletFileName", () => {
  it("appends the booklet suffix to the base name", () => {
    assert.strictEqual(bookletFileName("report.pdf"), "report-booklet.pdf");
    assert.strictEqual(bookletFileName("report.PDF"), "report-booklet.pdf");
    assert.strictEqual(bookletFileName("report"), "report-booklet.pdf");
  });

  it("falls back to document when the name is empty", () => {
    assert.strictEqual(bookletFileName(""), "document-booklet.pdf");
    assert.strictEqual(bookletFileName(".pdf"), "document-booklet.pdf");
  });

  it("keeps other extensions untouched", () => {
    assert.strictEqual(bookletFileName("notes.txt"), "notes.txt-booklet.pdf");
  });
});
