/**
 * PDF 拆分工具多语言文本。
 */
export function getPdfSplitTranslations(lang: string) {
  const normalized = lang.toLowerCase();
  const t = (zhCn: string, zhTw: string, en: string) =>
    normalized === "zh-tw" ? zhTw : normalized.startsWith("zh") ? zhCn : en;

  return {
    pdfSplit: {
      uploadPdf: t("选择 PDF 文件", "選擇 PDF 檔案", "Choose PDF"),
      supportsPdf: t("支持单个 PDF 文件", "支援單一 PDF 檔案", "One PDF file"),
      pages: t("页", "頁", "pages"),
      splitAfter: t("在这些页之后拆分", "在這些頁之後拆分", "Split after pages"),
      cutPointPlaceholder: t("例如：20, 50, 80", "例如：20, 50, 80", "e.g. 20, 50, 80"),
      cutPointHint: t(
        "可使用逗号、空格或中文逗号分隔页码。",
        "可使用逗號、空白或中文逗號分隔頁碼。",
        "Separate page numbers with commas or spaces.",
      ),
      preview: t("拆分预览", "拆分預覽", "Split preview"),
      fileCount: t("个文件", "個檔案", "files"),
      segment: t("文件", "檔案", "File"),
      pageRange: t("第 {start}–{end} 页", "第 {start}–{end} 頁", "Pages {start}–{end}"),
      downloadZip: t("下载 ZIP", "下載 ZIP", "Download ZIP"),
      processing: t("正在处理…", "正在處理…", "Processing…"),
      clear: t("清空", "清空", "Clear"),
      invalidPdf: t(
        "无法读取该 PDF 文件，请更换文件重试。",
        "無法讀取此 PDF 檔案，請更換檔案重試。",
        "Could not read this PDF. Please choose another file.",
      ),
      noFileError: t("请先选择 PDF 文件。", "請先選擇 PDF 檔案。", "Please choose a PDF first."),
      invalidCutPoint: t(
        "拆分点必须是 1 到 {max} 之间的页码。",
        "拆分點必須是 1 到 {max} 之間的頁碼。",
        "Split points must be between pages 1 and {max}.",
      ),
      invalidCutPointToken: t("请输入有效的页码。", "請輸入有效的頁碼。", "Enter valid page numbers."),
      localOnly: t(
        "文件只在浏览器本地处理，不会上传。",
        "檔案只在瀏覽器本機處理，不會上傳。",
        "Files are processed locally in your browser and never uploaded.",
      ),
      downloadFailed: t(
        "生成文件失败，请重试。",
        "產生檔案失敗，請重試。",
        "Failed to create the files. Please try again.",
      ),
    },
  };
}
