/**
 * 简繁转换工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const converterText = {
	simplifiedToTraditional: text(
		"简体 → 繁体",
		"簡體 → 繁體",
		"Simplified → Traditional",
	),
	traditionalToSimplified: text(
		"繁体 → 简体",
		"繁體 → 簡體",
		"Traditional → Simplified",
	),
	simplified: text("简体中文", "簡體中文", "Simplified Chinese"),
	traditional: text("繁体中文", "繁體中文", "Traditional Chinese"),
	enterTextToConvert: text(
		"请输入要转换的文字...",
		"請輸入要轉換的文字...",
		"Enter text to convert...",
	),
	clear: text("清空", "清空", "Clear"),
	copy: text("复制", "複製", "Copy"),
	copied: text("已复制", "已複製", "Copied"),
	copyFailed: text("复制失败", "複製失敗", "Copy failed"),
	loadFailed: text(
		"转换引擎加载失败，请刷新页面重试",
		"轉換引擎載入失敗，請重新整理頁面",
		"Failed to load the conversion engine, please reload the page",
	),
	conversionNote: text(
		"转换结果仅供参考",
		"轉換結果僅供參考",
		"Conversion results are for reference only",
	),
	emptyOutput: text("—", "—", "—"),
};

export type ConverterText = ReturnType<typeof getConverterText>;

export function getConverterText(lang: string) {
	return pick(converterText, lang);
}
