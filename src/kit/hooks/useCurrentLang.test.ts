import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { useCurrentLang } from "./useCurrentLang.ts";

const originalNavigator = Object.getOwnPropertyDescriptor(globalThis, "navigator");

function stubGlobal(key: string, value: unknown) {
	Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
}

afterEach(() => {
	if (originalNavigator) {
		Object.defineProperty(globalThis, "navigator", originalNavigator);
	} else {
		delete (globalThis as Record<string, unknown>).navigator;
	}
	delete (globalThis as Record<string, unknown>).window;
});

describe("useCurrentLang", () => {
	it("normalizes an explicit input language", () => {
		assert.strictEqual(useCurrentLang("en-US").lang, "en");
		assert.strictEqual(useCurrentLang("zh-CN").lang, "zh-cn");
	});

	it("resolves a language family to a supported locale", () => {
		assert.strictEqual(useCurrentLang("en-GB").lang, "en");
		assert.strictEqual(useCurrentLang("zh-TW").lang, "zh-tw");
	});

	it("falls back to the default locale for unsupported languages", () => {
		assert.strictEqual(useCurrentLang("fr-FR").lang, "zh-cn");
	});

	it("reports the Chinese flag consistently", () => {
		assert.strictEqual(useCurrentLang("zh-CN").isChinese, true);
		assert.strictEqual(useCurrentLang("zh-TW").isChinese, true);
		assert.strictEqual(useCurrentLang("en").isChinese, false);
	});

	it("reads the locale from the URL pathname when no input is given", () => {
		stubGlobal("window", { location: { pathname: "/en/tools/base64" } });
		assert.strictEqual(useCurrentLang().lang, "en");
	});

	it("falls back to navigator.language when the pathname has no locale", () => {
		stubGlobal("window", { location: { pathname: "/tools" } });
		stubGlobal("navigator", { language: "zh-TW" });
		assert.strictEqual(useCurrentLang().lang, "zh-tw");
	});

	it("defaults to zh-cn when no locale source is available", () => {
		stubGlobal("window", { location: { pathname: "/" } });
		stubGlobal("navigator", undefined);
		assert.strictEqual(useCurrentLang().lang, "zh-cn");
	});

	it("falls back to the default locale when window is unavailable", () => {
		// node 环境下没有 window，只能退回 navigator.language。
		stubGlobal("window", undefined);
		stubGlobal("navigator", { language: "en-US" });
		assert.strictEqual(useCurrentLang().lang, "en");
	});

	it("normalizes an empty language to the default locale", () => {
		const { normalizeLang } = useCurrentLang();
		assert.strictEqual(normalizeLang(""), "zh-cn");
		assert.strictEqual(normalizeLang(undefined), "zh-cn");
		assert.strictEqual(normalizeLang("zh"), "zh-cn");
		assert.strictEqual(normalizeLang("EN"), "en");
	});
});
