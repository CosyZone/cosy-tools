/**
 * `@coffic/cosy-tools` —— 10 个 Web 小工具的单一实现。
 *
 * 宿主站点（cofficlab / kuaiyizhi / 未来的站点）只做装配：
 * 读取 `toolList` / `toolDefinitions`，把 `definition.component` 渲染出来即可。
 *
 * 目录文案、排序、纯逻辑都来自 `@coffic/cosy-toolkit`；这里只补上界面组件。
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
import { passwordDefinition } from "./tools/password/index.ts";
import { timeDefinition } from "./tools/time/index.ts";
import { unitDefinition } from "./tools/unit/index.ts";

/** 本包支持的工具 id，与 `@coffic/cosy-toolkit` 的目录元数据一一对应。 */
export type ToolId = ToolMetaId;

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

/** 按 `order` 升序排列的工具列表，供宿主渲染导航与页面。 */
export const toolList: ToolDefinition[] = Object.values(toolDefinitions).sort(
	(a, b) => (a.order ?? 0) - (b.order ?? 0),
);

export { toolMeta };
export type { ToolDefinition };
