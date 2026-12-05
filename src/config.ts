/**
 * 网站的个人信息集中在这里，改这一个文件就能把站点变成你自己的。
 * 域名相关配置在根目录的 astro.config.mjs。
 */
export const site = {
  title: '小陈',
  description: '小陈的个人网站 —— 项目、文章与一些想法。',
  author: '小陈',
  tagline: '写代码，也写字。',
  intro:
    '我是一名软件开发者，关注 Web 开发与工具设计。这个网站用来存放我做过的项目和一些写作。',
  email: '207664020@qq.com',
  github: 'https://github.com/zhangzhengyue666',
  nav: [
    { label: '博客', href: '/blog/' },
    { label: '项目', href: '/projects/' },
    { label: '关于', href: '/about/' },
  ],
};

export type Project = {
  title: string;
  description: string;
  year: string;
  tags: string[];
  /** 项目主页，留空则标题不可点击 */
  href?: string;
  /** 源码仓库地址 */
  repo?: string;
};

export const projects: Project[] = [
  {
    title: '周星驰电影台词问答',
    description:
      '从周星驰电影经典台词里挖掉一个词，每轮随机十题，答完立刻知道对错和出处。',
    year: '2026',
    tags: ['Astro', 'TypeScript', 'CSS'],
    href: '/quiz/',
  },
  {
    title: '这个网站',
    description:
      '用 Astro 构建的极简个人网站，内容以 Markdown 编写，构建为纯静态页面并部署在 GitHub Pages。',
    year: '2026',
    tags: ['Astro', 'TypeScript', 'CSS'],
    repo: 'https://github.com/zhangzhengyue666/xiaochen',
  },
  {
    title: '阅读清单',
    description:
      '一个用来记录在读、想读和读完书目的轻量应用，支持标签、评分和年度统计。',
    year: '2025',
    tags: ['TypeScript', 'SQLite', 'Svelte'],
  },
  {
    title: '终端计时器',
    description:
      '一个常驻终端的状态栏计时工具，用来做番茄钟和记录每天专注的时长。',
    year: '2024',
    tags: ['Rust', 'CLI'],
  },
];
