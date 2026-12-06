import { resolveToolText } from "@coffic/cosy-toolkit/catalog";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pdfCompressDefinition } from "./index.ts";
import { getPdfCompressTranslations } from "./i18n.ts";

describe("pdf-compress definition", () => {
  it("exposes the expected id and ordering flags", () => {
    assert.strictEqual(pdfCompressDefinition.id, "pdf-compress");
    assert.strictEqual(pdfCompressDefinition.order, 102);
    assert.strictEqual(pdfCompressDefinition.showInFooter, true);
  });

  it("resolves title and description for both locales", () => {
    assert.strictEqual(resolveToolText(pdfCompressDefinition.title, "zh-CN"), "PDF 压缩工具");
    assert.strictEqual(resolveToolText(pdfCompressDefinition.title, "en"), "PDF Compressor");
    assert.ok(resolveToolText(pdfCompressDefinition.description, "zh-CN").includes(
      "压缩 PDF 体积",
    ));
    assert.ok(resolveToolText(pdfCompressDefinition.description, "en").includes(
      "entirely in your browser",
    ));
  });

  it("declares an illustration alternative for both locales", () => {
    const alt = pdfCompressDefinition.illustrationAlt;
    assert.notStrictEqual(alt, undefined);
    assert.strictEqual(resolveToolText(alt ?? "", "zh-CN"), "PDF 压缩工具插图");
    assert.strictEqual(resolveToolText(alt ?? "", "en"), "PDF compressor illustration");
  });

  it("resolves title, description and alt for zh-tw", () => {
    assert.strictEqual(resolveToolText(pdfCompressDefinition.title, "zh-tw"), "PDF 壓縮工具");
    assert.ok(resolveToolText(pdfCompressDefinition.description, "zh-tw").includes(
      "壓縮 PDF 體積",
    ));
    assert.strictEqual(resolveToolText(pdfCompressDefinition.illustrationAlt ?? "", "zh-tw"),
      "PDF 壓縮工具插圖",
    );
  });
});

describe("getPdfCompressTranslations", () => {
  it("returns zh strings for Chinese locales", () => {
    const t = getPdfCompressTranslations("zh-CN").pdfCompress;
    assert.strictEqual(t.uploadPdf, "选择 PDF 文件");
    assert.strictEqual(t.level, "压缩强度");
    assert.strictEqual(t.compress, "压缩并下载");
    assert.strictEqual(t.compressedSize, "压缩后大小");
  });

  it("returns zh-tw strings for the Traditional Chinese locale", () => {
    const t = getPdfCompressTranslations("zh-tw").pdfCompress;
    assert.strictEqual(t.uploadPdf, "選擇 PDF 檔案");
    assert.strictEqual(t.level, "壓縮強度");
    assert.strictEqual(t.compress, "壓縮並下載");
    assert.strictEqual(t.compressedSize, "壓縮後大小");
  });

  it("returns en strings otherwise", () => {
    const t = getPdfCompressTranslations("en-US").pdfCompress;
    assert.strictEqual(t.uploadPdf, "Choose PDF");
    assert.strictEqual(t.level, "Compression level");
    assert.strictEqual(t.compress, "Compress and download");
    assert.strictEqual(t.compressedSize, "Compressed size");
  });

  it("keeps the same key set across locales", () => {
    const zh = getPdfCompressTranslations("zh").pdfCompress;
    const zhTw = getPdfCompressTranslations("zh-tw").pdfCompress;
    const en = getPdfCompressTranslations("en").pdfCompress;
    assert.deepStrictEqual(Object.keys(zh).sort(), Object.keys(en).sort());
    assert.deepStrictEqual(Object.keys(zhTw).sort(), Object.keys(en).sort());
  });

  it("keeps every entry a non-empty string", () => {
    for (const lang of ["zh-CN", "zh-tw", "en"]) {
      for (const value of Object.values(getPdfCompressTranslations(lang).pdfCompress)) {
        assert.strictEqual(typeof value, "string");
        assert.ok(value.length > 0);
      }
    }
  });

  it("keeps the count placeholders the component replaces", () => {
    for (const lang of ["zh-CN", "zh-tw", "en"]) {
      const t = getPdfCompressTranslations(lang).pdfCompress;
      assert.ok(t.imagesRecompressed.includes("{count}"));
      assert.ok(t.imagesSkipped.includes("{count}"));
    }
  });
});
