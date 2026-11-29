import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { site } from '../config';
import { baseUrl } from '../utils';

export const GET: APIRoute = async (context) => {
  const posts = (
    await getCollection('blog', ({ data }) => !data.draft)
  ).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  // 部署在子路径时（如 GitHub Pages 的 /xiaochen/），站点地址要带上前缀
  const siteUrl = context.site ?? new URL('https://example.com');
  const baseSite = new URL(baseUrl, siteUrl);

  return rss({
    title: site.title,
    description: site.description,
    site: baseSite,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: new URL(`blog/${post.id}/`, baseSite).href,
    })),
    customData: '<language>zh-cn</language>',
  });
};
