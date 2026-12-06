/**
 * 时间戳转换工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./TimeTool.astro";

export const timeDefinition: ToolDefinition = {
	...toolMeta.time,
	component: Component,
};

export default timeDefinition;
