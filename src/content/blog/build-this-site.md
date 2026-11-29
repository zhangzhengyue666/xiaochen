---
title: 用 Astro 搭建这个网站
description: 从技术选型到部署，记录这个极简个人网站的完整搭建过程。
pubDate: 2026-11-28
tags: ['Astro', '教程']
---

这个网站由 [Astro](https://astro.build) 构建，内容用 Markdown 编写，托管在 Cloudflare Pages 上。这篇文章记录了几个关键决定。

## 为什么选 Astro

我需要的东西很简单：文章用 Markdown 写、页面是静态的、加载要快。Astro 默认不向浏览器发送 JavaScript，正好符合要求。

| 方案 | 优点 | 缺点 |
| --- | --- | --- |
| 原生 HTML | 最简单 | 文章多了难维护 |
| Next.js | 生态成熟 | 对静态博客偏重 |
| Astro | 内容优先、默认零 JS | 生态相对年轻 |

## 项目结构

```text
src/
├── components/     # 页头、页脚、列表
├── content/blog/   # Markdown 文章
├── layouts/        # 页面骨架
├── pages/          # 路由
└── styles/         # 全局样式
```

一篇文章就是一个 Markdown 文件。新增文章只需要在 `src/content/blog/` 下新建文件，写上 frontmatter，提交即可。

```markdown
---
title: 文章标题
description: 一句话摘要
pubDate: 2026-11-28
tags: ['标签']
---
```

## 部署

Cloudflare Pages 连接 GitHub 仓库后，每次推送都会自动构建。构建设置：

1. 构建命令填 `npm run build`
2. 输出目录填 `dist`
3. 绑定自己的域名

## 保持简单

这个站点没有评论、没有统计脚本、没有花哨的动画。少一点东西，就少一点需要维护的东西。

如果你也想拥有一个自己的角落，从现在开始就够了。
