/**
 * Cron 可视化工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const cronText = {
	dateLocale: text("zh-CN", "zh-TW", "en-US"),
	cronExpression: text("Cron 表达式", "Cron 運算式", "Cron expression"),
	count: text("显示条数", "顯示筆數", "Count"),
	timeZone: text("时区", "時區", "Time zone"),
	compute: text("计算", "計算", "Compute"),
	reset: text("重置", "重設", "Reset"),
	runAt: text("触发时间", "觸發時間", "Run at"),
	indexColumn: text("序号", "序號", "#"),
	noResults: text(
		"无结果，请检查表达式",
		"無結果，請檢查運算式",
		"No results, check the expression.",
	),
	parseFailed: text(
		"解析失败，请检查表达式",
		"解析失敗，請檢查運算式",
		"Failed to parse cron expression",
	),
	formatHelp: text(
		"格式：分 时 日 月 周；支持 *、列表、范围、步长，月/周可用名称",
		"格式：分 時 日 月 週；支援 *、清單、範圍、步長，月／週可用名稱",
		"Format: min hour dom month dow; supports *, lists, ranges, steps; month/dow names",
	),
	defaultExpression: text("*/5 * * * *", "*/5 * * * *", "*/5 * * * *"),
};

export type CronText = ReturnType<typeof getCronText>;

export function getCronText(lang: string) {
	return pick(cronText, lang);
}
