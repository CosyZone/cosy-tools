/**
 * Favicon 生成工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const faviconText = {
	uploadImage: text("上传图片", "上傳圖片", "Upload Image"),
	acceptedFormats: text("PNG / JPG / SVG", "PNG / JPG / SVG", "PNG / JPG / SVG"),
	supportedFormats: text(
		"支持 PNG, JPG, GIF 格式",
		"支援 PNG、JPG、GIF 格式",
		"Supports PNG, JPG, GIF formats",
	),
	pleaseUploadImage: text(
		"请上传图片文件",
		"請上傳圖片檔案",
		"Please upload an image file",
	),
	pleaseUploadImageFirst: text(
		"请先上传图片",
		"請先上傳圖片",
		"Please upload an image first",
	),
	generationFailed: text(
		"生成失败，请重试",
		"產生失敗，請重試",
		"Failed to generate favicon",
	),
	clear: text("清空", "清空", "Clear"),
	preview: text("预览", "預覽", "Preview"),
	previewAlt: text("上传图片预览", "上傳圖片預覽", "Uploaded image preview"),
	noImageYet: text("尚未上传", "尚未上傳", "No image yet"),
	generateIco: text("生成 favicon.ico", "產生 favicon.ico", "Generate favicon.ico"),
	generateIcoDesc1: text(
		"将生成多尺寸 (16/32/48/64) ICO 文件。",
		"將產生多尺寸 (16/32/48/64) ICO 檔案。",
		"Generates multi-size (16/32/48/64) ICO.",
	),
	generateIcoDesc2: text(
		"支持二维码/收藏夹/标签栏显示。",
		"支援 QR Code／書籤／分頁列顯示。",
		"Suitable for browser tabs and bookmarks.",
	),
	generateIcoButton: text("生成 ICO", "產生 ICO", "Generate ICO"),
	downloadIco: text("下载 favicon.ico", "下載 favicon.ico", "Download favicon.ico"),
};

export type FaviconText = ReturnType<typeof getFaviconText>;

export function getFaviconText(lang: string) {
	return pick(faviconText, lang);
}
