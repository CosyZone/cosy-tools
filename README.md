# @coffic/cosy-tools

Lumi 风格的共享工具插件：**网页小工具只有一套实现**，宿主站点（cofficlab / kuaiyizhi / 未来的站点）只负责装配。

- 目录文案、排序、纯逻辑 → [`@coffic/cosy-toolkit`](https://github.com/CosyZone/cosy-toolkit)
- 界面原语与主题 → [`@coffic/cosy-ui`（2.x）](https://github.com/CosyZone/cosy-ui/tree/2.x/packages/cosy-ui)
- 本包提供 **Astro 组件 + 三语文案 + 少量补充样式**，以及扩展工具使用的工具 UI 底座（[`src/kit`](./src/kit/README.md)）

## 安装

```bash
pnpm add github:CosyZone/cosy-tools#main astro
```

`astro` 是 peer dependency（`^7.0.0`）。

## 使用

```astro
---
import { toolList, toolDefinitions } from "@coffic/cosy-tools";
import { resolveToolText } from "@coffic/cosy-toolkit/catalog";

const lang = Astro.currentLocale ?? "zh-cn";
const { id } = Astro.params;
const definition = toolDefinitions[id];
const Tool = definition.component as unknown as (props: { lang?: string }) => unknown;
---

<h1>{resolveToolText(definition.title, lang)}</h1>
<p>{resolveToolText(definition.description, lang)}</p>
<Tool lang={lang} />
```

`toolList` 是按 `order` 升序排好的 `ToolDefinition[]`，可直接用来生成导航或页脚。

三个列表按需选用：

| 导出 | 内容 |
| --- | --- |
| `toolList` / `toolDefinitions` | 10 个通用工具（基于 cosy-ui） |
| `extendedToolList` / `extendedToolDefinitions` | 4 个扩展工具：PDF 拆分 / PDF 小册子 / PDF 压缩 / 节拍器（基于 `src/kit`） |
| `allToolList` | 以上全部，按 `order` 升序 |

扩展工具依赖宿主的 Tailwind + daisyUI，并需要让 Tailwind 扫描本包源码：

```css
@source "../../node_modules/@coffic/cosy-tools/src/**/*.{astro,ts}";
```

宿主需要在自己的 `astro.config.mjs` 里把这两个包从 SSR 外部化里排除（它们以源码形式被消费）：

```js
export default defineConfig({
  vite: { ssr: { noExternal: ["@coffic/cosy-ui", "@coffic/cosy-tools"] } },
});
```

## 工具一览

| id | 组件 | 做什么 |
| --- | --- | --- |
| `converter` | `ConverterTool` | 简体 ↔ 繁体互转（opencc-js，按需动态加载） |
| `json-validator` | `JsonValidatorTool` | JSON 校验 / 格式化 / 压缩，带错误定位 |
| `md5` | `Md5Tool` | 32 位小写 + 大写 MD5 摘要，逐项复制 |
| `base64` | `Base64Tool` | UTF-8 安全的 Base64 编码 / 解码，可切换模式 |
| `password` | `PasswordTool` | 可调长度与字符集的随机密码，一键复制 |
| `favicon` | `FaviconTool` | 上传图片，纯前端生成 16/32/48/64 多尺寸 `favicon.ico` |
| `time` | `TimeTool` | 时间戳 ↔ 可读时间互转，支持秒/毫秒与时区切换 |
| `unit` | `UnitTool` | 长度 / 质量 / 温度单位换算 |
| `code` | `CodeTool` | 生成 QR / Code128 PNG，并用 `BarcodeDetector` 解析图片 |
| `cron` | `CronTool` | 解析 5 字段 Cron，展示接下来 N 次触发时间 |
| `pdf-split` | `PdfSplitTool` | 按页码断点把 PDF 拆成多个文件并打包 ZIP（pdf-lib + jszip，纯浏览器本地） |
| `pdf-booklet` | `PdfBookletTool` | 把 PDF 按小册子折页顺序拼版为可打印横向 PDF（pdf-lib） |
| `pdf-compress` | `PdfCompressTool` | 三档压缩 PDF：轻度只重新打包，均衡 / 强力重编码内嵌 JPEG（pdf-lib + canvas） |
| `metronome` | `MetronomeTool` | 在线节拍器：BPM / 拍号 / 细分 / 打拍定速 |

## 约定

每个工具目录 `src/tools/<id>/` 固定三件套：

```
src/tools/<id>/
├── <Id>Tool.astro   # 组件：props { lang?: string }，根节点 <div class="cosy-tool cosy-scope" data-tool="<id>">
├── i18n.ts          # <id>Text（三语原文表）+ get<Id>Text(lang)
└── index.ts         # export const <id>Definition = { ...toolMeta["<id>"], component }
```

组件内部规则：

1. 只从 `@coffic/cosy-ui`、`@coffic/cosy-toolkit/*` 和相对路径导入，不出现任何宿主专属依赖。
2. 必须 `import "@coffic/cosy-ui/embed.css"` 与 `import "../../styles.css"`；根节点带 `cosy-scope` 类，cosy-ui 的主题变量与重置只在这个作用域内生效，不会改动宿主页面。
3. 所有面向用户的文案都走 `src/i18n.ts` 的 `pick()`（基于 toolkit 的 `text()` / `resolveToolText()`），三语齐备，不写死字符串。
4. 客户端逻辑写在组件内的 `<script>` 里，通过 `document.querySelectorAll('[data-tool="<id>"]')` 绑定，用 `dataset.bound` 防重复绑定，并监听 `astro:page-load`。
5. 客户端需要的文案通过 `<script type="application/json" data-role="i18n" set:html={toClientJson(t)}>` 注入，再从 DOM 读取，不在脚本里硬编码。
6. 纯逻辑（base64 / json / md5 / password / timestamp / unit / cron / barcode）一律从 toolkit 导入，不重复实现。
7. 标记里不使用 Tailwind 或 `cosy:` 工具类；补充样式只写在 `src/styles.css` 里，全部挂在 `.cosy-tool` 之下（BEM）。

扩展工具（`pdf-split` / `pdf-booklet` / `pdf-compress` / `metronome`）是从 cofficlab 整体迁入的既有实现，
界面基于 `src/kit`（Tailwind + daisyUI），文案函数与目录元数据内联在各自目录里，不适用上述第 2、3、7 条。

## 样式

`src/styles.css` 通过 `@coffic/cosy-tools/style.css` 导出，也会被每个组件自动引入。
它只包含 cosy-ui 组件表达不了的部分，例如：

- `.cosy-tool [hidden] { display: none !important; }` —— 组件自带的 `display:flex` 会盖掉 UA 的 `[hidden]`
- `.cosy-tool .cosy-text { margin-bottom: 0 }` —— 抹平 Text 默认的 1em 下边距
- 结果块、预览区、模式切换按钮、键值行、表格等工具专属结构

## 脚本

```bash
pnpm test          # node --test：目录契约 + 三语文案完整性 + 工具纯逻辑
pnpm check         # tsc --noEmit
pnpm build:fixture # 在 fixture/ 里 astro build，渲染全部 14 个工具
```

## 目录

```
src/
├── index.ts        # toolDefinitions / toolList / extendedToolList / allToolList
├── i18n.ts         # pick() / toClientJson()
├── styles.css      # .cosy-tool 下的补充样式
├── env.d.ts
├── kit/            # 工具 UI 底座（UI 组件 / 图标 / hooks / 共用文案），扩展工具使用
└── tools/<id>/     # 14 个工具
fixture/            # 私有 Astro 应用，用于验证整包可构建
test/               # node 测试 + .astro 解析钩子
```
