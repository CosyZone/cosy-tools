/**
 * 随机密码生成工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./PasswordTool.astro";

export const passwordDefinition: ToolDefinition = {
	...toolMeta.password,
	component: Component,
};

export default passwordDefinition;
