/**
 * PDF 小册子工具的目录定义。
 */
import { type ToolDefinition, text } from "@coffic/cosy-toolkit/catalog";
import Component from "./PdfBookletTool.astro";

export const pdfBookletDefinition: ToolDefinition = {
	component: Component,
  id: "pdf-booklet",
  title: text("PDF 小册子制作", "PDF 小冊子製作", "PDF Booklet Maker"),
  description: text(
    "将 PDF 按小册子折页顺序排版为可打印的横向 PDF，文件只在浏览器本地处理。",
    "將 PDF 依小冊子折頁順序排版為可列印的橫向 PDF，檔案只在瀏覽器本機處理。",
    "Impose a PDF into a printable booklet, entirely in your browser.",
  ),
  illustrationAlt: text("PDF 小册子制作工具插图", "PDF 小冊子製作工具插圖", "PDF booklet maker illustration"),
  order: 101,
  showInFooter: true,
};

export default pdfBookletDefinition;
