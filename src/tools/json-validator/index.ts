/**
 * JSON 格式校验工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./JsonValidatorTool.astro";

export const jsonValidatorDefinition: ToolDefinition = {
	...toolMeta["json-validator"],
	component: Component,
};

export default jsonValidatorDefinition;
