// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages 项目站点地址：https://<用户名>.github.io/<仓库名>/
// 以后换域名或部署到别处时，用环境变量覆盖即可，不必改代码。
const site = process.env.SITE_URL ?? 'https://zhangzhengyue666.github.io';
// GitHub Pages 项目站点部署在子路径 /xiaochen/ 下；换到根域名时把 BASE_PATH 设为 '/'
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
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
