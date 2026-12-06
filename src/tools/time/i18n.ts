/**
 * 时间戳转换工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const timeText = {
	timeZone: text("时区", "時區", "Time Zone"),
	timestampToTime: text("时间戳转时间", "時間戳轉時間", "Timestamp → Time"),
	supportsSecondsOrMilliseconds: text(
		"支持秒或毫秒时间戳",
		"支援秒或毫秒時間戳",
		"Supports seconds or milliseconds",
	),
	now: text("现在", "現在", "Now"),
	millisecondsShort: text("毫秒", "毫秒", "ms"),
	convert: text("转换", "轉換", "Convert"),
	selectedTz: text("目标时区", "目標時區", "Selected TZ"),
	utc: text("UTC", "UTC", "UTC"),
	localTz: text("本地时区", "本機時區", "Local TZ"),
	timeToTimestamp: text("时间转时间戳", "時間轉時間戳", "Time → Timestamp"),
	pickDatetimeAndTimezone: text(
		"选择日期时间并指定时区",
		"選擇日期時間並指定時區",
		"Pick a datetime and time zone",
	),
	datetimeInput: text("日期时间", "日期時間", "Date and time"),
	seconds: text("秒", "秒", "Seconds"),
	milliseconds: text("毫秒", "毫秒", "Milliseconds"),
	copy: text("复制结果", "複製結果", "Copy result"),
	copied: text("已复制", "已複製", "Copied"),
	copyFailed: text("复制失败", "複製失敗", "Copy failed"),
	pleaseEnterTimestamp: text(
		"请输入时间戳",
		"請輸入時間戳",
		"Please enter a timestamp",
	),
	invalidTimestamp: text("时间戳格式无效", "時間戳格式無效", "Invalid timestamp"),
	pleaseChooseDatetime: text(
		"请选择日期时间",
		"請選擇日期時間",
		"Please choose a datetime",
	),
	failedToParseDatetime: text(
		"无法解析日期时间",
		"無法解析日期時間",
		"Failed to parse datetime",
	),
	timestampPlaceholder: text("1691481600", "1691481600", "1691481600"),
	/** 客户端 `Intl.DateTimeFormat` 使用的 locale。 */
	dateLocale: text("zh-CN", "zh-TW", "en-US"),
	emptyOutput: text("—", "—", "—"),
};

export type TimeText = ReturnType<typeof getTimeText>;

export function getTimeText(lang: string) {
	return pick(timeText, lang);
}
