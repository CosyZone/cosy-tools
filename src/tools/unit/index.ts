/**
 * 单位换算工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./UnitTool.astro";

export const unitDefinition: ToolDefinition = {
	...toolMeta.unit,
	component: Component,
};

export default unitDefinition;
