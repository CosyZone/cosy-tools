/**
 * PDF 压缩工具多语言文本。
 */
export function getPdfCompressTranslations(lang: string) {
  const normalized = lang.toLowerCase();
  const t = (zhCn: string, zhTw: string, en: string) =>
    normalized === "zh-tw" ? zhTw : normalized.startsWith("zh") ? zhCn : en;

  return {
    pdfCompress: {
      uploadPdf: t("选择 PDF 文件", "選擇 PDF 檔案", "Choose PDF"),
      supportsPdf: t("支持单个 PDF 文件", "支援單一 PDF 檔案", "One PDF file"),
      pages: t("页", "頁", "pages"),
      clear: t("清空", "清空", "Clear"),
      level: t("压缩强度", "壓縮強度", "Compression level"),
      levelLight: t("轻度", "輕度", "Light"),
      levelBalanced: t("均衡", "均衡", "Balanced"),
      levelStrong: t("强力", "強力", "Strong"),
      levelLightHint: t(
        "只重新打包并移除多余元数据，不改动任何图片。",
        "只重新打包並移除多餘中繼資料，不改動任何圖片。",
        "Repacks the file and drops redundant metadata without touching images.",
      ),
      levelBalancedHint: t(
        "把过大的图片缩到最长边 2000 像素并降低 JPEG 质量。",
        "把過大的圖片縮到最長邊 2000 像素並降低 JPEG 品質。",
        "Downscales oversized images to 2000 px on the longest side and lowers JPEG quality.",
      ),
      levelStrongHint: t(
        "把图片缩到最长边 1300 像素并大幅降低 JPEG 质量，画质会明显下降。",
        "把圖片縮到最長邊 1300 像素並大幅降低 JPEG 品質，畫質會明顯下降。",
        "Downscales images to 1300 px and heavily lowers JPEG quality; visible loss is expected.",
      ),
      stripMetadata: t("清理文档元数据", "清理文件中繼資料", "Strip document metadata"),
      stripMetadataHint: t(
        "移除 XMP 元数据流，标题与作者等信息保留。",
        "移除 XMP 中繼資料流，標題與作者等資訊保留。",
        "Removes the XMP metadata stream; title and author are kept.",
      ),
      compress: t("压缩并下载", "壓縮並下載", "Compress and download"),
      processing: t("正在处理…", "正在處理…", "Processing…"),
      result: t("压缩结果", "壓縮結果", "Result"),
      originalSize: t("原始大小", "原始大小", "Original size"),
      compressedSize: t("压缩后大小", "壓縮後大小", "Compressed size"),
      saved: t("节省", "節省", "Saved"),
      imagesRecompressed: t("已重编码 {count} 张图片", "已重新編碼 {count} 張圖片", "Re-encoded {count} images"),
      imagesSkipped: t("跳过 {count} 张图片", "略過 {count} 張圖片", "Skipped {count} images"),
      keptOriginal: t(
        "该文件已接近最优，未能进一步压缩，下载的是原文件。",
        "此檔案已接近最佳，未能進一步壓縮，下載的是原檔案。",
        "This file is already close to optimal, so the download is the original file.",
      ),
      localOnly: t(
        "文件只在浏览器本地处理，不会上传。",
        "檔案只在瀏覽器本機處理，不會上傳。",
        "Files are processed locally in your browser and never uploaded.",
      ),
      invalidPdf: t(
        "无法读取该 PDF 文件，请更换文件重试。",
        "無法讀取此 PDF 檔案，請更換檔案重試。",
        "Could not read this PDF. Please choose another file.",
      ),
      noFileError: t("请先选择 PDF 文件。", "請先選擇 PDF 檔案。", "Please choose a PDF first."),
      compressFailed: t("压缩失败，请重试。", "壓縮失敗，請重試。", "Compression failed. Please try again."),
    },
  };
}
