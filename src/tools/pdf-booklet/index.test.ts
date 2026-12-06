import { resolveToolText } from "@coffic/cosy-toolkit/catalog";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pdfBookletDefinition } from "./index.ts";
import { getPdfBookletTranslations } from "./i18n.ts";

describe("pdf-booklet definition", () => {
  it("exposes the expected id and ordering flags", () => {
    assert.strictEqual(pdfBookletDefinition.id, "pdf-booklet");
    assert.strictEqual(pdfBookletDefinition.order, 101);
    assert.strictEqual(pdfBookletDefinition.showInFooter, true);
  });

  it("resolves title and description for both locales", () => {
    assert.strictEqual(resolveToolText(pdfBookletDefinition.title, "zh-CN"), "PDF 小册子制作");
    assert.strictEqual(resolveToolText(pdfBookletDefinition.title, "en"), "PDF Booklet Maker");
    assert.ok(resolveToolText(pdfBookletDefinition.description, "zh-CN").includes(
      "按小册子折页顺序排版",
    ));
    assert.ok(resolveToolText(pdfBookletDefinition.description, "en").includes(
      "entirely in your browser",
    ));
  });

  it("declares an illustration alternative for both locales", () => {
    const alt = pdfBookletDefinition.illustrationAlt;
    assert.notStrictEqual(alt, undefined);
    assert.strictEqual(resolveToolText(alt ?? "", "zh-CN"), "PDF 小册子制作工具插图");
    assert.strictEqual(resolveToolText(alt ?? "", "en"), "PDF booklet maker illustration");
  });

  it("resolves title, description and alt for zh-tw", () => {
    assert.strictEqual(resolveToolText(pdfBookletDefinition.title, "zh-tw"), "PDF 小冊子製作");
    assert.ok(resolveToolText(pdfBookletDefinition.description, "zh-tw").includes(
      "依小冊子折頁順序排版",
    ));
    assert.strictEqual(resolveToolText(pdfBookletDefinition.illustrationAlt ?? "", "zh-tw"), 
      "PDF 小冊子製作工具插圖",
    );
  });
});

describe("getPdfBookletTranslations", () => {
  it("returns zh strings for Chinese locales", () => {
    const t = getPdfBookletTranslations("zh-CN").pdfBooklet;
    assert.strictEqual(t.uploadPdf, "选择 PDF 文件");
    assert.strictEqual(t.paperSize, "输出纸张");
    assert.strictEqual(t.margin, "页边距（毫米）");
    assert.strictEqual(t.gutter, "装订线（毫米）");
    assert.strictEqual(t.cutMarks, "显示裁切线");
    assert.strictEqual(t.download, "下载小册子 PDF");
  });

  it("returns zh-tw strings for the Traditional Chinese locale", () => {
    const t = getPdfBookletTranslations("zh-tw").pdfBooklet;
    assert.strictEqual(t.uploadPdf, "選擇 PDF 檔案");
    assert.strictEqual(t.paperSize, "輸出紙張");
    assert.strictEqual(t.margin, "頁邊距（毫米）");
    assert.strictEqual(t.gutter, "裝訂線（毫米）");
    assert.strictEqual(t.cutMarks, "顯示裁切線");
    assert.strictEqual(t.download, "下載小冊子 PDF");
    assert.ok(t.pageOrderHint.includes("列印後沿中線摺疊"));
  });

  it("returns en strings otherwise", () => {
    const t = getPdfBookletTranslations("en-US").pdfBooklet;
    assert.strictEqual(t.uploadPdf, "Choose PDF");
    assert.strictEqual(t.paperSize, "Output paper");
    assert.strictEqual(t.margin, "Margin (mm)");
    assert.strictEqual(t.gutter, "Gutter (mm)");
    assert.strictEqual(t.cutMarks, "Show cut marks");
    assert.strictEqual(t.download, "Download booklet PDF");
  });

  it("keeps the same key set in both locales", () => {
    const zh = getPdfBookletTranslations("zh-CN").pdfBooklet;
    const en = getPdfBookletTranslations("en").pdfBooklet;
    assert.deepStrictEqual(Object.keys(zh).sort(), Object.keys(en).sort());
    assert.ok(Object.keys(zh).includes("pageOrderHint"));
    assert.ok(Object.keys(zh).includes("marginTooLarge"));
  });

  it("keeps the same key set for zh-tw", () => {
    const zhTw = getPdfBookletTranslations("zh-tw").pdfBooklet;
    const en = getPdfBookletTranslations("en").pdfBooklet;
    assert.deepStrictEqual(Object.keys(zhTw).sort(), Object.keys(en).sort());
    for (const value of Object.values(zhTw)) {
      assert.strictEqual(typeof value, "string");
      assert.ok(value.length > 0);
    }
  });

  it("keeps every entry a non-empty string", () => {
    const zh = getPdfBookletTranslations("zh").pdfBooklet;
    const en = getPdfBookletTranslations("en-US").pdfBooklet;
    for (const value of Object.values(zh)) {
      assert.strictEqual(typeof value, "string");
      assert.ok(value.length > 0);
    }
    for (const value of Object.values(en)) {
      assert.strictEqual(typeof value, "string");
      assert.ok(value.length > 0);
    }
  });
});
