/**
 * 工具类共享文案（toolbox 等）。
 */
export function getCommonTranslations(lang: string) {
	const isChinese = lang.toLowerCase().startsWith("zh");

	return {
common: {
			toolbox: isChinese ? "工具箱" : "Toolbox",
			illustration: isChinese ? "工具插图" : "Tool illustration",
		}
	};
}
