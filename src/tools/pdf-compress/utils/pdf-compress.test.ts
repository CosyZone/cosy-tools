import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  chooseOutput,
  compressedFileName,
  compressionProfiles,
  computeTargetSize,
  formatByteSize,
  parseCompressionLevel,
  planImageRecompression,
  savedPercentage,
  type EmbeddedImage,
} from "./pdf-compress.ts";

const jpeg = (overrides: Partial<EmbeddedImage> = {}): EmbeddedImage => ({
  filters: ["DCTDecode"],
  width: 3000,
  height: 2000,
  colorSpace: "DeviceRGB",
  hasTransparency: false,
  hasDecodeParams: false,
  byteLength: 500_000,
  ...overrides,
});

describe("compressionProfiles", () => {
  it("keeps images untouched on the light level", () => {
    assert.strictEqual(compressionProfiles.light.maxImageDimension, null);
    assert.strictEqual(compressionProfiles.light.jpegQuality, null);
  });

  it("shrinks more aggressively as the level gets stronger", () => {
    const { balanced, strong } = compressionProfiles;
    assert.ok(strong.maxImageDimension! < balanced.maxImageDimension!);
    assert.ok(strong.jpegQuality! < balanced.jpegQuality!);
  });
});

describe("parseCompressionLevel", () => {
  it("accepts the three known levels", () => {
    assert.strictEqual(parseCompressionLevel("light"), "light");
    assert.strictEqual(parseCompressionLevel("balanced"), "balanced");
    assert.strictEqual(parseCompressionLevel("strong"), "strong");
  });

  it("rejects anything else", () => {
    assert.strictEqual(parseCompressionLevel("extreme"), null);
    assert.strictEqual(parseCompressionLevel(""), null);
    assert.strictEqual(parseCompressionLevel(null), null);
    assert.strictEqual(parseCompressionLevel(undefined), null);
  });
});

describe("computeTargetSize", () => {
  it("keeps the size when it already fits", () => {
    assert.deepStrictEqual(computeTargetSize(800, 600, 2000), { width: 800, height: 600 });
  });

  it("scales the longest side down and keeps the aspect ratio", () => {
    assert.deepStrictEqual(computeTargetSize(3000, 2000, 1500), { width: 1500, height: 1000 });
    assert.deepStrictEqual(computeTargetSize(2000, 3000, 1500), { width: 1000, height: 1500 });
  });

  it("never collapses a side to zero", () => {
    assert.deepStrictEqual(computeTargetSize(10_000, 1, 100), { width: 100, height: 1 });
  });

  it("ignores a non-positive or non-finite limit", () => {
    assert.deepStrictEqual(computeTargetSize(3000, 2000, 0), { width: 3000, height: 2000 });
    assert.deepStrictEqual(computeTargetSize(3000, 2000, Number.NaN), { width: 3000, height: 2000 });
  });
});

describe("planImageRecompression", () => {
  it("plans a downscaled re-encode for a plain RGB JPEG", () => {
    assert.deepStrictEqual(planImageRecompression(jpeg(), compressionProfiles.balanced), {
      ok: true,
      width: 2000,
      height: 1333,
      grayscale: false,
    });
  });

  it("only lowers the quality when the image already fits", () => {
    const plan = planImageRecompression(jpeg({ width: 800, height: 600 }), compressionProfiles.strong);
    assert.deepStrictEqual(plan, { ok: true, width: 800, height: 600, grayscale: false });
  });

  it("flags grayscale images so the color space can be rewritten", () => {
    const plan = planImageRecompression(jpeg({ colorSpace: "DeviceGray" }), compressionProfiles.strong);
    assert.deepStrictEqual(plan, { ok: true, width: 1300, height: 867, grayscale: true });
  });

  it("skips every image on the light level", () => {
    assert.deepStrictEqual(planImageRecompression(jpeg(), compressionProfiles.light), {
      ok: false,
      reason: "disabled",
    });
  });

  it("skips images that are not single-filter JPEGs", () => {
    for (const filters of [["FlateDecode"], ["DCTDecode", "FlateDecode"], ["JPXDecode"], []] as const) {
      assert.deepStrictEqual(planImageRecompression(jpeg({ filters }), compressionProfiles.balanced), {
        ok: false,
        reason: "not-jpeg",
      });
    }
  });

  it("skips images carrying transparency", () => {
    assert.deepStrictEqual(
      planImageRecompression(jpeg({ hasTransparency: true }), compressionProfiles.balanced),
      { ok: false, reason: "transparency" },
    );
  });

  it("skips images with decode parameters", () => {
    assert.deepStrictEqual(
      planImageRecompression(jpeg({ hasDecodeParams: true }), compressionProfiles.balanced),
      { ok: false, reason: "decode-params" },
    );
  });

  it("skips color spaces the browser cannot round-trip", () => {
    for (const colorSpace of ["DeviceCMYK", "ICCBased", null] as const) {
      assert.deepStrictEqual(
        planImageRecompression(jpeg({ colorSpace }), compressionProfiles.balanced),
        { ok: false, reason: "unsupported-color-space" },
      );
    }
  });

  it("skips images that are too small to matter", () => {
    assert.deepStrictEqual(
      planImageRecompression(jpeg({ byteLength: 1023 }), compressionProfiles.balanced),
      { ok: false, reason: "too-small" },
    );
  });

  it("skips images with an unusable size", () => {
    assert.deepStrictEqual(
      planImageRecompression(jpeg({ width: 0 }), compressionProfiles.balanced),
      { ok: false, reason: "invalid-size" },
    );
    assert.deepStrictEqual(
      planImageRecompression(jpeg({ height: -4 }), compressionProfiles.balanced),
      { ok: false, reason: "invalid-size" },
    );
    assert.deepStrictEqual(
      planImageRecompression(jpeg({ width: 1.5 }), compressionProfiles.balanced),
      { ok: false, reason: "invalid-size" },
    );
  });
});

describe("chooseOutput", () => {
  it("keeps the candidate when it is smaller", () => {
    const original = new Uint8Array(100);
    const candidate = new Uint8Array(40);
    const result = chooseOutput(original, candidate);
    assert.strictEqual(result.bytes, candidate);
    assert.strictEqual(result.keptOriginal, false);
    assert.strictEqual(result.savedBytes, 60);
  });

  it("falls back to the original when the candidate is not smaller", () => {
    const original = new Uint8Array(100);
    for (const candidate of [new Uint8Array(100), new Uint8Array(120)]) {
      const result = chooseOutput(original, candidate);
      assert.strictEqual(result.bytes, original);
      assert.strictEqual(result.keptOriginal, true);
      assert.strictEqual(result.savedBytes, 0);
    }
  });
});

describe("savedPercentage", () => {
  it("reports the saved share with one decimal", () => {
    assert.strictEqual(savedPercentage(1000, 750), 25);
    assert.strictEqual(savedPercentage(3, 2), 33.3);
  });

  it("returns zero when nothing was saved", () => {
    assert.strictEqual(savedPercentage(1000, 1000), 0);
    assert.strictEqual(savedPercentage(1000, 1200), 0);
    assert.strictEqual(savedPercentage(0, 0), 0);
    assert.strictEqual(savedPercentage(Number.NaN, 10), 0);
  });
});

describe("compressedFileName", () => {
  it("appends a suffix to the base name", () => {
    assert.strictEqual(compressedFileName("report.pdf"), "report-compressed.pdf");
    assert.strictEqual(compressedFileName("report.PDF"), "report-compressed.pdf");
    assert.strictEqual(compressedFileName("report"), "report-compressed.pdf");
  });

  it("falls back to document when the name is empty", () => {
    assert.strictEqual(compressedFileName(""), "document-compressed.pdf");
    assert.strictEqual(compressedFileName(".pdf"), "document-compressed.pdf");
  });
});

describe("formatByteSize", () => {
  it("formats bytes, kilobytes and megabytes", () => {
    assert.strictEqual(formatByteSize(0), "0 B");
    assert.strictEqual(formatByteSize(-5), "0 B");
    assert.strictEqual(formatByteSize(512), "512 B");
    assert.strictEqual(formatByteSize(2048), "2 KB");
    assert.strictEqual(formatByteSize(1.5 * 1024 * 1024), "1.5 MB");
  });
});
