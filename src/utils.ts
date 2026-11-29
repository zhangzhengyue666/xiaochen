/** 部署前缀，例如 GitHub Pages 项目站点是 /xiaochen/，根路径时为 / */
export const baseUrl = import.meta.env.BASE_URL;

/** 给站内绝对路径加上部署前缀：withBase('/blog/') → /xiaochen/blog/ */
export function withBase(path: string): string {
  return `${baseUrl}${path.replace(/^\/+/, '')}`;
}

/** 统一使用 ISO 日期（2026-11-28），简洁且不受时区影响。 */
export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * 粗略估算阅读时间：中文按每分钟 400 字，英文按每分钟 200 词。
 */
export function readingTime(body: string | undefined): number | null {
  if (!body) return null;

  const text = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_~\-]/g, ' ');

  const cjk = (text.match(/[一-鿿]/g) ?? []).length;
  const words = (
    text.replace(/[一-鿿]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []
  ).length;

  return Math.max(1, Math.round(cjk / 400 + words / 200));
}
