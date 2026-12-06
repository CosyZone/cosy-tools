/**
 * MD5 计算工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./Md5Tool.astro";

export const md5Definition: ToolDefinition = {
	...toolMeta.md5,
	component: Component,
};

export default md5Definition;
