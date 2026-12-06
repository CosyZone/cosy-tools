/**
 * @coffic/cosy-tools 的多语言底座。
 *
 * 每个工具在 `src/tools/<id>/i18n.ts` 里用 cosy-toolkit 的 `text()` 声明三语文本：
 *
 * ```ts
 * export const base64Text = {
 *   encode: text("编码", "編碼", "Encode"),
 * };
 * ```
 *
 * 组件里用 `pick(base64Text, lang)` 拿到扁平的 `Record<key, string>`，
 * 既用于服务端渲染，也通过 `<script type="application/json" data-role="i18n">`
 * 注入给客户端脚本，保证界面上没有任何硬编码文案。
 */
import { resolveToolText, text, type ToolText } from "@coffic/cosy-toolkit/catalog";

/** 工具文案字典：三语文本工厂的集合。 */
export type ToolTextMap = Record<string, ToolText>;

/** 字典在当前语言下解析后的形状。 */
export type ResolvedTextMap<T extends ToolTextMap> = {
	[K in keyof T]: string;
};

/**
 * 把三语文本字典解析成当前语言下的扁平字符串字典。
 *
 * 语言规则由 cosy-toolkit 决定：`zh-tw` 取繁体，其余 `zh*` 取简体，其他语言取英文。
 */
export function pick<T extends ToolTextMap>(
	def: T,
	lang: string,
): ResolvedTextMap<T> {
	const resolved = {} as ResolvedTextMap<T>;
	for (const key of Object.keys(def) as Array<keyof T>) {
		resolved[key] = resolveToolText(def[key], lang);
	}
	return resolved;
}

/**
 * 把已解析的文案安全地序列化进 `<script type="application/json">`。
 *
 * `</script>` 之类的片段会被转义，避免提前闭合脚本标签。
 */
export function toClientJson(value: unknown): string {
	return JSON.stringify(value).replace(/</g, "\\u003c");
}

export { text };
export type { ToolText };
