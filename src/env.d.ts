/// <reference types="astro/client" />

// 允许在 TypeScript 中直接导入 .astro 组件（宿主与 tsc 检查共用）。
declare module "*.astro" {
	const Component: unknown;
	export default Component;
}

declare module "*.css" {
	const content: string;
	export default content;
}
