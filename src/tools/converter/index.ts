/**
 * 简繁转换工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./ConverterTool.astro";

export const converterDefinition: ToolDefinition = {
	...toolMeta.converter,
	component: Component,
};

export default converterDefinition;
