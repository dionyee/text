# 个人空间

按 Niallspace 的视觉结构实现的个人网站，使用 Astro、React、Tailwind CSS 和 shadcn/ui。内容、品牌图形与代码在本项目内维护。

## 本地开发

```sh
npm install
npm run dev
```

访问 `http://localhost:4321`。本地开发会显示实践草稿。内容集中在 `src/data/content.ts`，目前姓名、头像和联系方式没有确认，因此未添加。

## 检查与构建

```sh
npm run check
npm run build
```

正式构建只输出 `publicationStatus: 'published'` 的实践和工具。目前实践均为草稿，正式版保留首页和关于页，并隐藏实践与工具入口。

若要在本地检查完整静态版本（包括草稿）：

```sh
npm run build:preview
npm run preview
```

预览构建包含 noindex 标记，不用于公开发布。部署静态文件时请配置真实的 404 响应，禁止把所有未知路径重写至首页。

## 维护

- 视觉变量与布局：`src/styles/global.css`
- 页面外壳：`src/layouts/SiteLayout.astro`
- 阅读模板：`src/layouts/ReadingLayout.astro`
- shadcn 组件：`src/components/ui`
- 主题选择与手机导航：React 小组件；其余内容由 Astro 直接输出 HTML
- 方法区动效：直接使用 [Hairline](https://hairline.lucasmarkes.com/figures) 的 Exploded、Riffle、Cabinet 原版组件，来源与 MIT 许可见 `THIRD_PARTY_NOTICES.md`
- 规范：`DESIGN.md`，最新还原方向见文档开头的 v1.2 补充

参考截图与研究文件仅留在 `references/`，不会复制到公开目录。本站未集成任何统计、邮件或第三方提交服务。
