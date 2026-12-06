import { resolveToolText } from "@coffic/cosy-toolkit/catalog";
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { metronomeDefinition } from "./index.ts";
import { getMetronomeTranslations } from "./i18n.ts";

describe("metronome definition", () => {
  it("exposes the expected id and ordering flags", () => {
    assert.strictEqual(metronomeDefinition.id, "metronome");
    assert.strictEqual(metronomeDefinition.order, 110);
    assert.strictEqual(metronomeDefinition.showInFooter, true);
  });

  it("resolves title and description for both locales", () => {
    assert.strictEqual(resolveToolText(metronomeDefinition.title, "zh-CN"), "节拍器");
    assert.strictEqual(resolveToolText(metronomeDefinition.title, "en"), "Metronome");
  });

  it("resolves title and description for zh-tw", () => {
    assert.strictEqual(resolveToolText(metronomeDefinition.title, "zh-tw"), "節拍器");
    assert.ok(resolveToolText(metronomeDefinition.description, "zh-tw").includes("BPM"));
    assert.strictEqual(resolveToolText(metronomeDefinition.illustrationAlt ?? "", "zh-tw"), "節拍器工具插圖");
  });
});

describe("getMetronomeTranslations", () => {
  it("returns zh strings for Chinese locales", () => {
    const t = getMetronomeTranslations("zh-CN").metronome;
    assert.strictEqual(t.start, "开始");
    assert.strictEqual(t.stop, "停止");
    assert.strictEqual(t.tapTempo, "打拍定速");
  });

  it("returns zh-tw strings for the Traditional Chinese locale", () => {
    const t = getMetronomeTranslations("zh-tw").metronome;
    assert.strictEqual(t.start, "開始");
    assert.strictEqual(t.stop, "停止");
    assert.strictEqual(t.tapTempo, "打拍定速");
    assert.strictEqual(t.spaceHint, "空白鍵開始／停止");
  });

  it("returns en strings otherwise", () => {
    const t = getMetronomeTranslations("en").metronome;
    assert.strictEqual(t.start, "Start");
    assert.strictEqual(t.stop, "Stop");
    assert.strictEqual(t.tapTempo, "Tap tempo");
  });

  it("keeps the same key set in both locales", () => {
    const zh = getMetronomeTranslations("zh-CN").metronome;
    const en = getMetronomeTranslations("en").metronome;
    assert.deepStrictEqual(Object.keys(zh).sort(), Object.keys(en).sort());
    assert.ok(Object.keys(zh).includes("accentNote"));
  });

  it("keeps the same key set for zh-tw", () => {
    const zhTw = getMetronomeTranslations("zh-tw").metronome;
    const en = getMetronomeTranslations("en").metronome;
    assert.deepStrictEqual(Object.keys(zhTw).sort(), Object.keys(en).sort());
    for (const value of Object.values(zhTw)) {
      assert.strictEqual(typeof value, "string");
      assert.ok(value.length > 0);
    }
  });

  it("keeps every entry a non-empty string", () => {
    const zh = getMetronomeTranslations("zh").metronome;
    const en = getMetronomeTranslations("en-US").metronome;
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
