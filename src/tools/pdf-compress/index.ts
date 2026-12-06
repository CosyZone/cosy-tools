/**
 * PDF 压缩工具的目录定义。
 */
import { type ToolDefinition, text } from "@coffic/cosy-toolkit/catalog";
import Component from "./PdfCompressTool.astro";

export const pdfCompressDefinition: ToolDefinition = {
  component: Component,
  id: "pdf-compress",
  title: text("PDF 压缩工具", "PDF 壓縮工具", "PDF Compressor"),
  description: text(
    "压缩 PDF 体积，可选降低图片分辨率与质量，文件只在浏览器本地处理。",
    "壓縮 PDF 體積，可選降低圖片解析度與品質，檔案只在瀏覽器本機處理。",
    "Shrink a PDF, optionally lowering image resolution and quality, entirely in your browser.",
  ),
  illustrationAlt: text("PDF 压缩工具插图", "PDF 壓縮工具插圖", "PDF compressor illustration"),
  order: 102,
  showInFooter: true,
};

export default pdfCompressDefinition;
