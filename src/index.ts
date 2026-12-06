/**
 * `@coffic/cosy-tools` —— 跨站共享的 Web 小工具实现。
 *
 * 宿主站点（cofficlab / kuaiyizhi / 未来的站点）只做装配：
 * 读取 `toolList` / `extendedToolList` / `allToolList`，把 `definition.component` 渲染出来即可。
 *
 * 目录文案、排序、纯逻辑都来自 `@coffic/cosy-toolkit`；这里只补上界面组件。
 * 通用工具的界面基于 `@coffic/cosy-ui`；扩展工具（PDF / 节拍器）基于本包的 `src/kit` 工具 UI 底座。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta, type ToolMetaId } from "@coffic/cosy-toolkit/tools";
import { base64Definition } from "./tools/base64/index.ts";
import { codeDefinition } from "./tools/code/index.ts";
import { converterDefinition } from "./tools/converter/index.ts";
import { cronDefinition } from "./tools/cron/index.ts";
import { faviconDefinition } from "./tools/favicon/index.ts";
import { jsonValidatorDefinition } from "./tools/json-validator/index.ts";
import { md5Definition } from "./tools/md5/index.ts";
import { metronomeDefinition } from "./tools/metronome/index.ts";
import { passwordDefinition } from "./tools/password/index.ts";
import { pdfBookletDefinition } from "./tools/pdf-booklet/index.ts";
import { pdfCompressDefinition } from "./tools/pdf-compress/index.ts";
import { pdfSplitDefinition } from "./tools/pdf-split/index.ts";
import { timeDefinition } from "./tools/time/index.ts";
import { unitDefinition } from "./tools/unit/index.ts";

/** 本包支持的通用工具 id，与 `@coffic/cosy-toolkit` 的目录元数据一一对应。 */
export type ToolId = ToolMetaId;

/** 扩展工具 id：目录元数据随实现内联，不在 `@coffic/cosy-toolkit` 的 `toolMeta` 里。 */
export type ExtendedToolId = "pdf-split" | "pdf-booklet" | "pdf-compress" | "metronome";

const byOrder = (a: ToolDefinition, b: ToolDefinition) =>
	(a.order ?? 0) - (b.order ?? 0);

/** 以工具 id 为键的完整定义（含界面组件）。 */
export const toolDefinitions: Record<ToolId, ToolDefinition> = {
	base64: base64Definition,
	code: codeDefinition,
	converter: converterDefinition,
	cron: cronDefinition,
	favicon: faviconDefinition,
	"json-validator": jsonValidatorDefinition,
	md5: md5Definition,
	password: passwordDefinition,
	time: timeDefinition,
	unit: unitDefinition,
};

/** 扩展工具定义：PDF 拆分 / PDF 小册子 / PDF 压缩 / 节拍器。 */
export const extendedToolDefinitions: Record<ExtendedToolId, ToolDefinition> = {
	"pdf-split": pdfSplitDefinition,
	"pdf-booklet": pdfBookletDefinition,
	"pdf-compress": pdfCompressDefinition,
	metronome: metronomeDefinition,
};

/** 按 `order` 升序排列的通用工具列表，供宿主渲染导航与页面。 */
export const toolList: ToolDefinition[] = Object.values(toolDefinitions).sort(byOrder);

/** 按 `order` 升序排列的扩展工具列表；宿主按需追加。 */
export const extendedToolList: ToolDefinition[] = Object.values(
	extendedToolDefinitions,
).sort(byOrder);

/** 通用工具 + 扩展工具的完整列表。 */
export const allToolList: ToolDefinition[] = [...toolList, ...extendedToolList].sort(
	byOrder,
);

export { toolMeta };
export type { ToolDefinition };
