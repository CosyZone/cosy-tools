import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getCommonTranslations } from "./i18n.ts";

describe("getCommonTranslations", () => {
  it("returns zh strings for Chinese locales", () => {
    assert.strictEqual(getCommonTranslations("zh-CN").common.toolbox, "工具箱");
    assert.strictEqual(getCommonTranslations("zh").common.illustration, "工具插图");
  });

  it("returns en strings otherwise", () => {
    assert.strictEqual(getCommonTranslations("en").common.toolbox, "Toolbox");
    assert.strictEqual(getCommonTranslations("en-US").common.illustration, "Tool illustration");
  });

  it("keeps the same key set in both locales", () => {
    const zh = getCommonTranslations("zh-CN").common;
    const en = getCommonTranslations("en").common;
    assert.deepStrictEqual(Object.keys(zh).sort(), Object.keys(en).sort());
    assert.ok(Object.keys(zh).includes("illustration"));
  });

  it("keeps every entry a non-empty string", () => {
    const zh = getCommonTranslations("zh").common;
    const en = getCommonTranslations("en-US").common;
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
