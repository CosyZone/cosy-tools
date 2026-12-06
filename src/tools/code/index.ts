/**
 * 条形码 / 二维码工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./CodeTool.astro";

export const codeDefinition: ToolDefinition = {
	...toolMeta.code,
	component: Component,
};

export default codeDefinition;
