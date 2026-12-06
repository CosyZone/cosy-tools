/**
 * JSON 格式校验工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const jsonValidatorText = {
	jsonInput: text("JSON 输入", "JSON 輸入", "JSON Input"),
	pasteJsonHere: text("在此粘贴 JSON...", "在此貼上 JSON...", "Paste JSON here..."),
	formattedOutput: text("格式化结果", "格式化結果", "Formatted Output"),
	compress: text("压缩", "壓縮", "Compress"),
	clear: text("清空", "清空", "Clear"),
	copy: text("复制", "複製", "Copy"),
	copied: text("已复制", "已複製", "Copied"),
	copyFailed: text("复制失败", "複製失敗", "Copy failed"),
	invalidJson: text("JSON 格式错误", "JSON 格式錯誤", "Invalid JSON"),
	localProcessing: text(
		"所有处理均在本地完成，不会上传数据",
		"所有處理皆在本機完成，不會上傳資料",
		"All processing is done locally, no data is uploaded",
	),
	emptyOutput: text("—", "—", "—"),
};

export type JsonValidatorText = ReturnType<typeof getJsonValidatorText>;

export function getJsonValidatorText(lang: string) {
	return pick(jsonValidatorText, lang);
}
