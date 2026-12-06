/**
 * Cron 表达式可视化工具的目录定义。
 */
import type { ToolDefinition } from "@coffic/cosy-toolkit/catalog";
import { toolMeta } from "@coffic/cosy-toolkit/tools";
import Component from "./CronTool.astro";

export const cronDefinition: ToolDefinition = {
	...toolMeta.cron,
	component: Component,
};

export default cronDefinition;
