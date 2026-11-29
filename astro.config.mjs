// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 部署前把这里改成你的正式域名（Cloudflare Pages 默认是 https://<项目名>.pages.dev）
// 也可以不改文件，在 Cloudflare Pages 里设置环境变量 SITE_URL 来覆盖。
const site = process.env.SITE_URL ?? 'https://example.com';

export default defineConfig({
  site,
  // 保留 HTML 语义下的空格处理，避免行内元素之间的空格被吃掉
  compressHTML: true,
  integrations: [sitemap()],
  markdown: {
    // 代码块跟随站点的浅色/深色主题切换
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
