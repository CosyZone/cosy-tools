import { defineConfig } from "astro/config";

export default defineConfig({
	// 源码直消费的包（.astro / .ts / .css）必须交给 Vite 处理，不能被 SSR 外部化。
	vite: {
		ssr: {
			noExternal: ["@coffic/cosy-ui", "@coffic/cosy-tools"],
		},
	},
});
