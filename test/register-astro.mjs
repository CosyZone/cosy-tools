/**
 * 注册 `.astro` 解析钩子，供 `node --test` 使用。
 *
 * 通过 `--import ./test/register-astro.mjs` 传入。
 */
import { registerHooks } from "node:module";

const STUB_URL = new URL("./astro-stub.mjs", import.meta.url).href;

registerHooks({
	resolve(specifier, context, nextResolve) {
		if (specifier.endsWith(".astro")) {
			return { url: STUB_URL, shortCircuit: true, format: "module" };
		}
		return nextResolve(specifier, context);
	},
});
