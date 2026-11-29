# 个人网站

一个极简文字风格的个人网站：首页简介 + 项目展示 + Markdown 博客。

基于 **Astro 7** 构建，默认零客户端 JS，支持深色模式、RSS、站点地图，部署在 GitHub Pages。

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
├── .github/workflows/    # GitHub Actions：推送到 main 自动部署 Pages
├── astro.config.mjs      # 站点配置（域名、子路径、集成）
├── public/               # 原样复制的静态资源
│   ├── favicon.svg
│   └── _headers          # 自定义响应头（GitHub Pages 会忽略，留给其他平台用）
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

## 部署到 GitHub Pages

代码在 GitHub 仓库 `zhangzhengyue666/xiaochen`，仓库里已经有 `.github/workflows/deploy.yml`，推送到 `main` 时会自动构建并发到 GitHub Pages。

### 首次启用

1. 打开仓库的 **Settings → Pages**
2. **Build and deployment → Source** 选择 **GitHub Actions**
3. 推送一次 `main`（或在 **Actions** 里手动运行 workflow），完成后站点地址是：

   ```
   https://zhangzhengyue666.github.io/xiaochen/
   ```

之后每次 push 到 `main` 都会自动重新构建和部署。

### 关于子路径

项目站点部署在 `/xiaochen/` 子路径下，所以 `astro.config.mjs` 配置了 `base`，页面里的站内链接都通过 `src/utils.ts` 的 `withBase()` 加前缀。本地开发默认是根路径 `/`，不受影响。

构建时的 `SITE_URL` 和 `BASE_PATH` 写在 `.github/workflows/deploy.yml` 的 `env` 里。如果以后换成根域名（或把仓库改名为 `<用户名>.github.io`），把 `BASE_PATH` 改成 `/` 即可，页面代码不用动。

### 换成自己的域名

在仓库 **Settings → Pages → Custom domain** 填域名，并按提示到域名商配置 DNS。然后把 workflow 里的 `SITE_URL` 改成新域名、`BASE_PATH` 改成 `/`（用根域名时），重新推送一次即可。

> 国内访问：`*.github.io` 的可访问性因运营商和时段而异，不是长期稳定方案。要国内稳定访问，需要自己的域名 + ICP 备案 + 国内云托管。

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
