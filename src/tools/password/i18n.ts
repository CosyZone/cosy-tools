/**
 * 随机密码生成工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const passwordText = {
	length: text("密码长度", "密碼長度", "Length"),
	lengthRange: text("6 - 64", "6 - 64", "6 - 64"),
	uppercase: text("大写字母", "大寫字母", "Uppercase"),
	lowercase: text("小写字母", "小寫字母", "Lowercase"),
	numbers: text("数字", "數字", "Numbers"),
	symbols: text("符号", "符號", "Symbols"),
	result: text("生成结果", "產生結果", "Result"),
	regenerate: text("重新生成", "重新產生", "Regenerate"),
	copy: text("复制", "複製", "Copy"),
	copied: text("已复制", "已複製", "Copied"),
	copyFailed: text("复制失败", "複製失敗", "Copy failed"),
	selectAtLeastOne: text(
		"请至少选择一种字符类型",
		"請至少選擇一種字元類型",
		"Select at least one character set",
	),
	emptyOutput: text("—", "—", "—"),
};

export type PasswordText = ReturnType<typeof getPasswordText>;

export function getPasswordText(lang: string) {
	return pick(passwordText, lang);
}
