# 工具 UI 底座（`@coffic/cosy-tools/kit`）

工具类页面的共享 UI 基础设施：共享 Astro UI 组件、图标、语言解析 hook 与工具页共用文案。
原先是 cofficlab 仓库内的 `@coffic/tool-kit`，现已整体收进本共享包，供扩展工具
（PDF 拆分 / PDF 小册子 / 节拍器）与其宿主直接复用。

## 公开入口

- `./kit/ui/*` → `src/kit/ui/*.astro`：共享 UI 组件
- `./kit/icons/*` → `src/kit/icons/*.astro`：图标组件
- `./kit/hooks/*` → `src/kit/hooks/*.ts`：`useCurrentLang(inputLang?)`（返回 `{ lang, isChinese, normalizeLang }`）、`useToast()`
- `./kit/i18n` → `src/kit/i18n.ts`：`getCommonTranslations(lang)`，工具页共用的「工具箱」等文案
- `./kit/types/toast` → `src/kit/types/toast.ts`：`ToastOptions`、`ToastState`

```ts
import { useCurrentLang } from "@coffic/cosy-tools/kit/hooks/useCurrentLang";
import { getCommonTranslations } from "@coffic/cosy-tools/kit/i18n";
```

工具目录契约（`ToolDefinition` / `ToolText` / `resolveToolText` / `text` / `toolMeta`）不在这里，
统一从 `@coffic/cosy-toolkit/catalog` 与 `@coffic/cosy-toolkit/tools` 引用。

## 目录结构

- `src/kit/hooks/`：`useCurrentLang`、`useToast`
- `src/kit/i18n.ts`：工具类共享文案
- `src/kit/ui/`：21 个共享 Astro 组件
- `src/kit/icons/`：12 个 RemixIcon 风格 SVG 图标组件
- `src/kit/types/`：toast 类型

### UI 组件

Alert / Badge / Button / ButtonGroup / Card / CardBody / CardTitle / FieldHint /
FieldLabel / FieldLabelText / Flex / FormControl / Grid / Icon / Input / Select /
Spinner / Table / Text / Textarea / Toggle。

组件只负责把语义化 props 映射为 class，**样式依赖宿主已接入的 Tailwind + daisyUI**；
多数组件接受 `class` 并把其余属性透传到根元素。`Icon.astro` 通过 `icon` 属性接收
图标组件，`size` / `tone` 控制尺寸与配色。

宿主使用这些组件时，需要让 Tailwind 扫描本包源码（Tailwind v4 默认不扫 `node_modules`）：

```css
@source "../../node_modules/@coffic/cosy-tools/src/**/*.{astro,ts}";
```

### 图标

RiBarcodeLine / RiCheckLine / RiCheckboxBlankCircleLine / RiCheckboxCircleLine /
RiClipboardLine / RiDownloadLine / RiInformationLine / RiQrCodeLine / RiRefreshLine /
RiSwapLine / RiUpload2Line / RiUploadLine。

## 约定

- 本底座不含任何具体工具逻辑；纯逻辑与目录元数据在 `@coffic/cosy-toolkit`。
- 通用工具（10 个）基于 `@coffic/cosy-ui`，不使用本底座；只有扩展工具使用它。
