/**
 * Favicon 生成工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./FaviconTool.astro";

export const faviconDefinition: ToolDefinition = {
	...toolMeta.favicon,
	component: Component,
};

export default faviconDefinition;
