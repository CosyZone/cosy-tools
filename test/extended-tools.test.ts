/**
 * 扩展工具（PDF 拆分 / PDF 小册子 / PDF 压缩 / 节拍器）的目录契约测试。
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveToolText } from "@coffic/cosy-toolkit/catalog";
import {
	allToolList,
	extendedToolDefinitions,
	extendedToolList,
	toolList,
	type ExtendedToolId,
} from "../src/index.ts";

const LOCALES = ["zh-cn", "zh-tw", "en"] as const;
const EXTENDED_IDS: ExtendedToolId[] = ["pdf-split", "pdf-booklet", "pdf-compress", "metronome"];

test("extendedToolDefinitions 恰好覆盖 4 个扩展工具 id", () => {
	assert.deepStrictEqual(Object.keys(extendedToolDefinitions).sort(), [...EXTENDED_IDS].sort());
});

test("扩展工具的 id / order / showInFooter 与原实现一致", () => {
	assert.strictEqual(extendedToolDefinitions["pdf-split"].id, "pdf-split");
	assert.strictEqual(extendedToolDefinitions["pdf-split"].order, 100);
	assert.strictEqual(extendedToolDefinitions["pdf-booklet"].order, 101);
	assert.strictEqual(extendedToolDefinitions["pdf-compress"].order, 102);
	assert.strictEqual(extendedToolDefinitions.metronome.order, 110);
	for (const id of EXTENDED_IDS) {
		assert.strictEqual(extendedToolDefinitions[id].showInFooter, true);
		assert.notStrictEqual(extendedToolDefinitions[id].component, undefined);
	}
});

test("扩展工具目录文案三语均非空", () => {
	for (const id of EXTENDED_IDS) {
		const definition = extendedToolDefinitions[id];
		for (const lang of LOCALES) {
			assert.ok(resolveToolText(definition.title, lang).length > 0);
			assert.ok(resolveToolText(definition.description, lang).length > 0);
			assert.ok(resolveToolText(definition.illustrationAlt, lang).length > 0);
		}
	}
});

test("extendedToolList 按 order 升序且 allToolList 覆盖全部 14 个工具", () => {
	assert.deepStrictEqual(
		extendedToolList.map((definition) => definition.id),
		["pdf-split", "pdf-booklet", "pdf-compress", "metronome"],
	);
	assert.strictEqual(allToolList.length, toolList.length + extendedToolList.length);
	assert.strictEqual(new Set(allToolList.map((definition) => definition.id)).size, allToolList.length);
	for (let index = 1; index < allToolList.length; index++) {
		assert.ok((allToolList[index - 1].order ?? 0) <= (allToolList[index].order ?? 0));
	}
});
