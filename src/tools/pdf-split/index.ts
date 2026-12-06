/**
 * PDF 拆分工具的目录定义。
 */
import { type ToolDefinition, text } from "@coffic/cosy-toolkit/catalog";
import Component from "./PdfSplitTool.astro";

export const pdfSplitDefinition: ToolDefinition = {
	component: Component,
  id: "pdf-split",
  title: text("PDF 拆分工具", "PDF 拆分工具", "PDF Splitter"),
  description: text(
    "按页码断点把 PDF 拆分成多个文件，文件只在浏览器本地处理。",
    "依頁碼斷點把 PDF 拆分成多個檔案，檔案只在瀏覽器本機處理。",
    "Split a PDF into multiple files by page breaks, entirely in your browser.",
  ),
  illustrationAlt: text("PDF 拆分工具插图", "PDF 拆分工具插圖", "PDF splitter illustration"),
  order: 100,
  showInFooter: true,
};

export default pdfSplitDefinition;
