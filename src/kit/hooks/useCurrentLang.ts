// 注：保持与源 provider-i18n 一致的 string[] 语义（.map 结果），
// 这样下方 .includes(lower) / .find() 接受任意 string 入参。
const supportedLocales: readonly string[] = ["zh-cn", "zh-tw", "en"];
const defaultLocale = "zh-cn";

export type SupportedLang = string;

const normalizeLang = (lang?: string): SupportedLang => {
  if (!lang) return defaultLocale;
  const lower = lang.toLowerCase();
  if (supportedLocales.includes(lower)) {
    return lower;
  }
  const languageFamily = lower.split("-")[0];
  return (
    supportedLocales.find((locale) => locale.split("-")[0] === languageFamily) ??
    defaultLocale
  );
};

export function useCurrentLang(inputLang?: string) {
  const resolve = (): SupportedLang => {
    if (inputLang) return normalizeLang(inputLang);

    if (typeof window !== "undefined") {
      const pathLang = window.location.pathname.split("/")[1]?.toLowerCase();
      if (pathLang && supportedLocales.includes(pathLang)) {
        return pathLang;
      }
    }

    if (typeof navigator !== "undefined") {
      return normalizeLang(navigator.language);
    }

    return defaultLocale;
  };

  const lang = resolve();
  const isChinese = lang === "zh-cn" || lang === "zh-tw";

  return { lang, isChinese, normalizeLang };
}
