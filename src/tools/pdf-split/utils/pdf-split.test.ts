import assert from "node:assert/strict";
import { describe, it } from "node:test";
import type { PdfSplitPointError } from "./pdf-split.ts";
import { buildSegments, parseCutPoints, splitFileName } from "./pdf-split.ts";

describe("parseCutPoints", () => {
  it("parses comma, whitespace, and full-width separators", () => {
    assert.deepStrictEqual(parseCutPoints("2， 5 8", 10), { ok: true, points: [2, 5, 8] });
    assert.deepStrictEqual(parseCutPoints("2、5", 10), { ok: true, points: [2, 5] });
    assert.deepStrictEqual(parseCutPoints("2,5,8", 10), { ok: true, points: [2, 5, 8] });
  });

  it("removes duplicates and sorts the result", () => {
    assert.deepStrictEqual(parseCutPoints("8, 2, 2, 5", 10), { ok: true, points: [2, 5, 8] });
  });

  it("accepts an empty input as an empty cut list", () => {
    assert.deepStrictEqual(parseCutPoints("", 10), { ok: true, points: [] });
    assert.deepStrictEqual(parseCutPoints("   ", 10), { ok: true, points: [] });
    assert.deepStrictEqual(parseCutPoints(",, ,", 10), { ok: true, points: [] });
  });

  it("rejects a non-numeric token", () => {
    assert.deepStrictEqual(parseCutPoints("two", 10), {
      ok: false,
      error: { kind: "invalid-token", token: "two" },
    });
    assert.deepStrictEqual(parseCutPoints("2, x", 10), {
      ok: false,
      error: { kind: "invalid-token", token: "x" },
    });
  });

  it("rejects negative and fractional tokens", () => {
    assert.deepStrictEqual(parseCutPoints("-1", 10), {
      ok: false,
      error: { kind: "invalid-token", token: "-1" },
    });
    assert.deepStrictEqual(parseCutPoints("1.5", 10), {
      ok: false,
      error: { kind: "invalid-token", token: "1.5" },
    });
  });

  it("rejects page numbers outside the document", () => {
    assert.deepStrictEqual(parseCutPoints("0", 10), {
      ok: false,
      error: { kind: "out-of-range", page: 0, pageCount: 10 },
    });
    assert.deepStrictEqual(parseCutPoints("10", 10), {
      ok: false,
      error: { kind: "out-of-range", page: 10, pageCount: 10 },
    });
  });

  it("rejects page numbers that are not safe integers", () => {
    const result = parseCutPoints("999999999999999999999", 10);
    assert.strictEqual(result.ok, false);
    assert.strictEqual((result as { error: PdfSplitPointError }).error.kind, "out-of-range");
  });
});

describe("buildSegments", () => {
  it("builds stable one-based segments", () => {
    assert.deepStrictEqual(buildSegments(10, [6, 2, 2, 99]), [
      { index: 1, startPage: 1, endPage: 2 },
      { index: 2, startPage: 3, endPage: 6 },
      { index: 3, startPage: 7, endPage: 10 },
    ]);
  });

  it("returns a single segment when there is no cut point", () => {
    assert.deepStrictEqual(buildSegments(10, []), [
      { index: 1, startPage: 1, endPage: 10 },
    ]);
  });

  it("drops cut points that fall outside the document", () => {
    assert.deepStrictEqual(buildSegments(4, [0, 2, 9, -3]), [
      { index: 1, startPage: 1, endPage: 2 },
      { index: 2, startPage: 3, endPage: 4 },
    ]);
  });

  it("returns an empty list for invalid page counts", () => {
    assert.deepStrictEqual(buildSegments(0, [1]), []);
    assert.deepStrictEqual(buildSegments(-2, [1]), []);
    assert.deepStrictEqual(buildSegments(1.5, [1]), []);
    assert.deepStrictEqual(buildSegments(Number.NaN, [1]), []);
  });

  it("keeps a single-page document as one segment", () => {
    assert.deepStrictEqual(buildSegments(1, [1, 2]), [
      { index: 1, startPage: 1, endPage: 1 },
    ]);
  });
});

describe("splitFileName", () => {
  it("appends the part index to the base name", () => {
    assert.strictEqual(splitFileName("story.pdf", 2), "story-part-2.pdf");
    assert.strictEqual(splitFileName("story.PDF", 1), "story-part-1.pdf");
    assert.strictEqual(splitFileName("story", 3), "story-part-3.pdf");
  });

  it("falls back to document when the name is empty", () => {
    assert.strictEqual(splitFileName("", 1), "document-part-1.pdf");
    assert.strictEqual(splitFileName(".pdf", 1), "document-part-1.pdf");
  });
});
