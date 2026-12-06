/**
 * `.astro` 组件在 Node 测试里的占位实现。
 *
 * 每个组件只会被断言“存在且是函数”，不需要真实渲染。
 */
export default function AstroComponentStub() {
	return null;
}
