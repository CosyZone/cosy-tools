import { resolveToolText } from "@coffic/cosy-toolkit/catalog";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { pdfSplitDefinition } from "./index.ts";
import { getPdfSplitTranslations } from "./i18n.ts";

describe("pdf-split definition", () => {
  it("exposes the expected id and ordering flags", () => {
    assert.strictEqual(pdfSplitDefinition.id, "pdf-split");
    assert.strictEqual(pdfSplitDefinition.order, 100);
    assert.strictEqual(pdfSplitDefinition.showInFooter, true);
  });

  it("resolves title and description for both locales", () => {
    assert.strictEqual(resolveToolText(pdfSplitDefinition.title, "zh-CN"), "PDF 拆分工具");
    assert.strictEqual(resolveToolText(pdfSplitDefinition.title, "en"), "PDF Splitter");
    assert.ok(resolveToolText(pdfSplitDefinition.description, "zh-CN").includes(
      "按页码断点把 PDF 拆分成多个文件",
    ));
    assert.ok(resolveToolText(pdfSplitDefinition.description, "en").includes(
      "entirely in your browser",
    ));
  });

  it("declares an illustration alternative for both locales", () => {
    const alt = pdfSplitDefinition.illustrationAlt;
    assert.notStrictEqual(alt, undefined);
    assert.strictEqual(resolveToolText(alt ?? "", "zh-CN"), "PDF 拆分工具插图");
    assert.strictEqual(resolveToolText(alt ?? "", "en"), "PDF splitter illustration");
  });

  it("resolves title, description and alt for zh-tw", () => {
    assert.strictEqual(resolveToolText(pdfSplitDefinition.title, "zh-tw"), "PDF 拆分工具");
    assert.ok(resolveToolText(pdfSplitDefinition.description, "zh-tw").includes(
      "依頁碼斷點把 PDF 拆分成多個檔案",
    ));
    assert.strictEqual(resolveToolText(pdfSplitDefinition.illustrationAlt ?? "", "zh-tw"), 
      "PDF 拆分工具插圖",
    );
  });
});

describe("getPdfSplitTranslations", () => {
  it("returns zh strings for Chinese locales", () => {
    const t = getPdfSplitTranslations("zh-CN").pdfSplit;
    assert.strictEqual(t.uploadPdf, "选择 PDF 文件");
    assert.strictEqual(t.splitAfter, "在这些页之后拆分");
    assert.strictEqual(t.cutPointPlaceholder, "例如：20, 50, 80");
    assert.strictEqual(t.pageRange, "第 {start}–{end} 页");
    assert.strictEqual(t.downloadZip, "下载 ZIP");
  });

  it("returns zh-tw strings for the Traditional Chinese locale", () => {
    const t = getPdfSplitTranslations("zh-tw").pdfSplit;
    assert.strictEqual(t.uploadPdf, "選擇 PDF 檔案");
    assert.strictEqual(t.splitAfter, "在這些頁之後拆分");
    assert.strictEqual(t.cutPointPlaceholder, "例如：20, 50, 80");
    assert.strictEqual(t.pageRange, "第 {start}–{end} 頁");
    assert.strictEqual(t.downloadZip, "下載 ZIP");
    assert.strictEqual(t.fileCount, "個檔案");
  });

  it("returns en strings otherwise", () => {
    const t = getPdfSplitTranslations("en-US").pdfSplit;
    assert.strictEqual(t.uploadPdf, "Choose PDF");
    assert.strictEqual(t.splitAfter, "Split after pages");
    assert.strictEqual(t.cutPointPlaceholder, "e.g. 20, 50, 80");
    assert.strictEqual(t.pageRange, "Pages {start}–{end}");
    assert.strictEqual(t.downloadZip, "Download ZIP");
  });

  it("keeps the same key set in both locales", () => {
    const zh = getPdfSplitTranslations("zh").pdfSplit;
    const en = getPdfSplitTranslations("en").pdfSplit;
    assert.deepStrictEqual(Object.keys(zh).sort(), Object.keys(en).sort());
    assert.ok(Object.keys(zh).includes("invalidCutPoint"));
    assert.ok(Object.keys(zh).includes("invalidCutPointToken"));
  });

  it("keeps the same key set for zh-tw", () => {
    const zhTw = getPdfSplitTranslations("zh-tw").pdfSplit;
    const en = getPdfSplitTranslations("en").pdfSplit;
    assert.deepStrictEqual(Object.keys(zhTw).sort(), Object.keys(en).sort());
    for (const value of Object.values(zhTw)) {
      assert.strictEqual(typeof value, "string");
      assert.ok(value.length > 0);
    }
  });

  it("keeps every entry a non-empty string", () => {
    const zh = getPdfSplitTranslations("zh-CN").pdfSplit;
    const en = getPdfSplitTranslations("en").pdfSplit;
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
