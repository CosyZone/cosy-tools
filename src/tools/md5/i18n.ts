/**
 * MD5 计算工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const md5Text = {
	inputText: text("输入文本", "輸入文字", "Input text"),
	inputPlaceholder: text(
		"输入待计算 MD5 的内容",
		"輸入要計算 MD5 的內容",
		"Enter text to hash",
	),
	calculateMd5: text("计算 MD5", "計算 MD5", "Compute MD5"),
	clear: text("清空", "清空", "Clear"),
	lowercase32: text("32 位小写", "32 字元小寫", "32 chars (lowercase)"),
	uppercase32: text("32 位大写", "32 字元大寫", "32 chars (uppercase)"),
	copy: text("复制", "複製", "Copy"),
	copied: text("已复制", "已複製", "Copied"),
	copyFailed: text("复制失败", "複製失敗", "Copy failed"),
	emptyOutput: text("—", "—", "—"),
};

export type Md5Text = ReturnType<typeof getMd5Text>;

export function getMd5Text(lang: string) {
	return pick(md5Text, lang);
}
