/**
 * Base64 编码解码工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./Base64Tool.astro";

export const base64Definition: ToolDefinition = {
	...toolMeta.base64,
	component: Component,
};

export default base64Definition;
