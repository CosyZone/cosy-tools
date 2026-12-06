/**
 * 条形码 / 二维码工具的三语文案。
 */
import { pick, text } from "../../i18n.ts";

export const codeText = {
	qrMode: text("QR", "QR", "QR"),
	code128Mode: text("Code128", "Code128", "Code128"),
	enterTextToGenerate: text(
		"输入内容生成条码/二维码",
		"輸入內容產生條碼／QR Code",
		"Enter text to generate",
	),
	sampleText: text("Hello, Cosy!", "Hello, Cosy!", "Hello, Cosy!"),
	generate: text("生成", "產生", "Generate"),
	downloadPng: text("下载 PNG", "下載 PNG", "Download PNG"),
	pleaseEnterText: text("请输入内容", "請輸入內容", "Please enter text"),
	decodeFromImage: text("解析图片中的码", "解析圖片中的條碼", "Decode from image"),
	supportsQrCode128: text(
		"支持 QR 与 Code128（浏览器需支持 BarcodeDetector）",
		"支援 QR 與 Code128（瀏覽器需支援 BarcodeDetector）",
		"Supports QR & Code128 via BarcodeDetector",
	),
	chooseImage: text("选择图片", "選擇圖片", "Choose image"),
	uploadImageToDecode: text(
		"等待上传图片进行解析…",
		"等待上傳圖片以進行解析…",
		"Upload an image to decode...",
	),
	decodeSupported: text("浏览器支持解析", "瀏覽器支援解析", "Decode supported"),
	decodeUnsupported: text(
		"当前浏览器不支持解析",
		"目前瀏覽器不支援解析",
		"Decode unsupported in this browser",
	),
	browserNotSupported: text(
		"当前浏览器不支持 BarcodeDetector，请换用 Chrome / Edge 最新版",
		"目前瀏覽器不支援 BarcodeDetector，請改用最新版 Chrome／Edge",
		"BarcodeDetector is not supported. Please try latest Chrome/Edge.",
	),
	noCodeDetected: text(
		"未识别到码，请更清晰的图片",
		"未偵測到條碼，請改用更清晰的圖片",
		"No code detected. Try a clearer image.",
	),
	decodeFailed: text(
		"解析失败，请换张图片重试",
		"解析失敗，請換一張圖片重試",
		"Decode failed, try another image.",
	),
};

export type CodeText = ReturnType<typeof getCodeText>;

export function getCodeText(lang: string) {
	return pick(codeText, lang);
}
