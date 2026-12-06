/**
 * `@coffic/cosy-tools` 的目录与文案契约测试。
 *
 * 运行：`pnpm test`（等价于
 * `node --experimental-strip-types --import ./test/register-astro.mjs --test test/*.test.ts`）。
 */
import assert from "node:assert/strict";
import { test } from "node:test";
import { resolveToolText, type ToolText } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import { toolDefinitions, toolList, type ToolId } from "../src/index.ts";
import { base64Text } from "../src/tools/base64/i18n.ts";
import { codeText } from "../src/tools/code/i18n.ts";
import { converterText } from "../src/tools/converter/i18n.ts";
import { cronText } from "../src/tools/cron/i18n.ts";
import { faviconText } from "../src/tools/favicon/i18n.ts";
import { jsonValidatorText } from "../src/tools/json-validator/i18n.ts";
import { md5Text } from "../src/tools/md5/i18n.ts";
import { passwordText } from "../src/tools/password/i18n.ts";
import { timeText } from "../src/tools/time/i18n.ts";
import { unitText } from "../src/tools/unit/i18n.ts";

const LOCALES = ["zh-cn", "zh-tw", "en"] as const;

/** 工具 id → 该工具的原始三语文案表。 */
const TEXT_MAPS: Record<ToolId, Record<string, ToolText>> = {
	base64: base64Text,
	code: codeText,
	converter: converterText,
	cron: cronText,
	favicon: faviconText,
	"json-validator": jsonValidatorText,
	md5: md5Text,
	password: passwordText,
	time: timeText,
	unit: unitText,
};

test("toolDefinitions 恰好覆盖 toolMeta 中的 10 个工具 id", () => {
	const metaIds = Object.keys(toolMeta).sort();
	const definedIds = Object.keys(toolDefinitions).sort();

	assert.equal(metaIds.length, 10, "toolMeta 应当包含 10 个工具");
	assert.deepEqual(definedIds, metaIds);
	assert.deepEqual(Object.keys(TEXT_MAPS).sort(), metaIds);
});

test("每个定义都带上了界面组件，且 id / order 与 toolMeta 一致", () => {
	for (const [id, definition] of Object.entries(toolDefinitions)) {
		const meta = toolMeta[id as ToolId];

		assert.ok(definition.component, `${id} 缺少 component`);
		assert.equal(definition.id, meta.id, `${id} 的 id 与 toolMeta 不一致`);
		assert.equal(definition.order, meta.order, `${id} 的 order 与 toolMeta 不一致`);
		assert.equal(
			definition.showInFooter,
			meta.showInFooter,
			`${id} 的 showInFooter 与 toolMeta 不一致`,
		);
		assert.equal(
			typeof definition.component,
			"function",
			`${id} 的 component 应当是组件函数`,
		);
	}
});

test("toolList 按 order 升序排列且无重复", () => {
	assert.equal(toolList.length, 10);

	const orders = toolList.map((definition) => definition.order ?? 0);
	const sorted = [...orders].sort((a, b) => a - b);
	assert.deepEqual(orders, sorted);
	assert.equal(new Set(toolList.map((definition) => definition.id)).size, 10);
});

test("toolList 的 id 顺序与 toolMeta 的 order 排序一致", () => {
	const expected = Object.values(toolMeta)
		.slice()
		.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
		.map((meta) => meta.id);

	assert.deepEqual(
		toolList.map((definition) => definition.id),
		expected,
	);
});

test("目录文案（title / description / illustrationAlt）三语均非空", () => {
	for (const [id, meta] of Object.entries(toolMeta)) {
		for (const field of ["title", "description", "illustrationAlt"] as const) {
			for (const lang of LOCALES) {
				const value = resolveToolText(meta[field], lang);
				assert.ok(
					typeof value === "string" && value.trim().length > 0,
					`${id}.${field} 在 ${lang} 下为空`,
				);
			}
		}
	}
});

test("每个工具的每条界面文案在 zh-cn / zh-tw / en 下均解析为非空字符串", () => {
	let checked = 0;

	for (const [id, map] of Object.entries(TEXT_MAPS)) {
		const keys = Object.keys(map);
		assert.ok(keys.length > 0, `${id} 的文案表为空`);

		for (const key of keys) {
			const raw = map[key];
			assert.equal(
				typeof raw,
				"function",
				`${id}.${key} 应当由 text() 工厂创建`,
			);

			for (const lang of LOCALES) {
				const value = resolveToolText(raw, lang);
				assert.ok(
					typeof value === "string" && value.trim().length > 0,
					`${id}.${key} 在 ${lang} 下解析为空`,
				);
			}

			checked += 1;
		}
	}

	assert.ok(checked > 100, `只校验了 ${checked} 条文案，疑似漏项`);
});

test("未知语言回落到英文，zh-* 变体命中简体中文", () => {
	assert.equal(resolveToolText(codeText.sampleText, "fr-FR"), "Hello, Cosy!");
	assert.equal(resolveToolText(cronText.dateLocale, "zh"), "zh-CN");
	assert.equal(resolveToolText(cronText.dateLocale, "zh-TW"), "zh-TW");
	assert.equal(resolveToolText(cronText.dateLocale, "ja"), "en-US");
});
