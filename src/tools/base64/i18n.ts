/**
 * Base64 编码解码工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const base64Text = {
	encode: text("编码", "編碼", "Encode"),
	decode: text("解码", "解碼", "Decode"),
	input: text("输入", "輸入", "Input"),
	decodeInput: text("Base64 输入", "Base64 輸入", "Base64 Input"),
	output: text("结果", "結果", "Output"),
	switchMode: text("切换编码/解码", "切換編碼／解碼", "Switch mode"),
	clear: text("清空", "清空", "Clear"),
	copy: text("复制", "複製", "Copy"),
	copied: text("已复制", "已複製", "Copied"),
	copyFailed: text("复制失败", "複製失敗", "Copy failed"),
	processFailed: text(
		"处理失败，请检查输入",
		"處理失敗，請檢查輸入",
		"Failed to process input",
	),
	encodePlaceholder: text(
		"输入要编码的文本",
		"輸入要編碼的文字",
		"Enter text to encode",
	),
	decodePlaceholder: text(
		"输入要解码的 Base64 文本",
		"輸入要解碼的 Base64 文字",
		"Enter Base64 to decode",
	),
	emptyOutput: text("—", "—", "—"),
};

export type Base64Text = ReturnType<typeof getBase64Text>;

export function getBase64Text(lang: string) {
	return pick(base64Text, lang);
}
