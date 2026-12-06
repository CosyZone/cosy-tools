/**
 * PDF 小册子工具多语言文本。
 */
export function getPdfBookletTranslations(lang: string) {
  const normalized = lang.toLowerCase();
  const t = (zhCn: string, zhTw: string, en: string) =>
    normalized === "zh-tw" ? zhTw : normalized.startsWith("zh") ? zhCn : en;

  return {
    pdfBooklet: {
      uploadPdf: t("选择 PDF 文件", "選擇 PDF 檔案", "Choose PDF"),
      supportsPdf: t("支持单个 PDF 文件", "支援單一 PDF 檔案", "One PDF file"),
      pages: t("页", "頁", "pages"),
      sheets: t("张纸", "張紙", "sheets"),
      paperSize: t("输出纸张", "輸出紙張", "Output paper"),
      a4Landscape: t("A4 横向", "A4 橫向", "A4 landscape"),
      margin: t("页边距（毫米）", "頁邊距（毫米）", "Margin (mm)"),
      gutter: t("装订线（毫米）", "裝訂線（毫米）", "Gutter (mm)"),
      cutMarks: t("显示裁切线", "顯示裁切線", "Show cut marks"),
      cutMarksHint: t("方便裁切和折叠", "方便裁切與摺疊", "Helpful for trimming and folding"),
      preview: t("拼版预览", "拼版預覽", "Imposition preview"),
      sheet: t("第 {index} 张", "第 {index} 張", "Sheet {index}"),
      front: t("正面", "正面", "Front"),
      back: t("背面", "背面", "Back"),
      blank: t("空白", "空白", "Blank"),
      download: t("下载小册子 PDF", "下載小冊子 PDF", "Download booklet PDF"),
      processing: t("正在生成…", "正在產生…", "Generating…"),
      clear: t("清空", "清空", "Clear"),
      localOnly: t(
        "文件只在浏览器本地处理，不会上传。",
        "檔案只在瀏覽器本機處理，不會上傳。",
        "Files are processed locally in your browser and never uploaded.",
      ),
      pageOrderHint: t(
        "每张纸正反两面各放两页，打印后沿中线折叠。",
        "每張紙正反兩面各放兩頁，列印後沿中線摺疊。",
        "Each sheet places two pages on each side. Print double-sided and fold at the center.",
      ),
      invalidPdf: t(
        "无法读取该 PDF 文件，请更换文件重试。",
        "無法讀取此 PDF 檔案，請更換檔案重試。",
        "Could not read this PDF. Please choose another file.",
      ),
      noFileError: t("请先选择 PDF 文件。", "請先選擇 PDF 檔案。", "Please choose a PDF first."),
      invalidSetting: t(
        "页边距和装订线必须是有效的非负数。",
        "頁邊距與裝訂線必須是有效的非負數。",
        "Margins and gutter must be valid non-negative numbers.",
      ),
      marginTooLarge: t(
        "页边距或装订线过大，无法在 A4 纸上排版。",
        "頁邊距或裝訂線過大，無法在 A4 紙上排版。",
        "The margins or gutter are too large for an A4 sheet.",
      ),
      downloadFailed: t(
        "生成文件失败，请重试。",
        "產生檔案失敗，請重試。",
        "Failed to create the booklet. Please try again.",
      ),
    },
  };
}
