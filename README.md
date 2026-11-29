# 个人网站

一个极简文字风格的个人网站：首页简介 + 项目展示 + Markdown 博客。

基于 **Astro 7** 构建，默认零客户端 JS，支持深色模式、RSS、站点地图，部署在 Cloudflare Pages。

## 本地开发

需要 Node.js 20.3 或更高版本。

```bash
npm install
npm run dev        # 开发服务器 http://localhost:4321
npm run build      # 构建到 dist/
npm run preview    # 预览构建结果
npm run check      # TypeScript / Astro 类型检查
```

## 把它变成你自己的

### 1. 改个人信息

编辑 `src/config.ts`，替换其中的占位内容：

- `site.title` / `site.author`：名字
- `site.tagline` / `site.intro`：首页的一句话介绍和简介
- `site.email` / `site.github`：联系方式
- `projects`：项目列表（标题、描述、年份、标签、链接）

### 2. 改域名

编辑根目录 `astro.config.mjs` 里的 `site`，改成你的正式域名。

也可以在部署平台设置环境变量 `SITE_URL` 来覆盖，这样不用改代码。

### 3. 写文章

在 `src/content/blog/` 下新建 `.md` 文件，文件名就是 URL（例如 `my-post.md` → `/blog/my-post/`）：

```markdown
---
title: 文章标题
description: 一句话摘要，会显示在列表和搜索结果里
pubDate: 2026-11-28
tags: ['标签']
draft: false
---

正文……
```

把 `draft` 设为 `true`，文章就不会出现在列表、RSS 和构建结果中。

### 4. 替换占位内容

- `src/pages/about.astro`：关于页的自我介绍、经历
- `src/content/blog/`：两篇示例文章，可直接删除或改写
- `public/favicon.svg`：网站图标
- `src/config.ts` 里的 `projects`：三个示例项目

## 目录结构

```text
├── astro.config.mjs      # 站点配置（域名、集成）
├── public/               # 原样复制的静态资源
│   ├── favicon.svg
│   └── _headers          # Cloudflare Pages 响应头
├── src/
│   ├── components/       # 页头、页脚、文章列表、项目列表、主题切换
│   ├── content/blog/     # Markdown 文章
│   ├── content.config.ts # 内容集合的 schema
│   ├── config.ts         # 个人信息与项目数据
│   ├── layouts/          # 页面骨架
│   ├── pages/            # 路由（首页、博客、项目、关于、RSS）
│   ├── styles/global.css # 全部样式
│   └── utils.ts          # 日期格式、阅读时间
└── package.json
```

## 部署到 Cloudflare Pages

1. 把代码推到一个 GitHub 仓库（本目录还不是 git 仓库，可执行 `git init` 后提交）
2. 打开 [Cloudflare Pages](https://pages.cloudflare.com/)，选择 **Connect to Git**，授权并选中这个仓库
3. 构建设置：
   - Framework preset：**Astro**
   - Build command：`npm run build`
   - Build output directory：`dist`
4. 部署完成后会得到一个 `*.pages.dev` 域名；之后可在 **Custom domains** 绑定自己的域名

每次推送到 `main` 分支都会自动重新构建和部署。

> 国内访问：`*.pages.dev` 及自定义域名的速度因地区而异。若追求国内访问速度，可另选国内云主机 + ICP 备案，流程会更长。

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 生产构建 |
| `npm run preview` | 本地预览构建产物 |
| `npm run check` | 类型检查 |

## 可选的下一步

- 评论：接入 [Giscus](https://giscus.app/)（基于 GitHub Discussions，无需自建后端）
- 统计：使用不收集个人数据的 [Umami](https://umami.is/) 或 Cloudflare Web Analytics
- 图片：把封面图放进 `public/` 或 `src/assets/`，在 Markdown 中引用
- 标签页：为 `src/pages/tags/[tag].astro` 增加按标签归档
