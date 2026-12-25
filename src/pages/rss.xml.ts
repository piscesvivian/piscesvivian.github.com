import type { APIRoute } from 'astro';

const posts = [
  {
    title: '开始学 Linux',
    description: '2014 年留下的一份 Linux 笔记：看 CPU、内存、磁盘、网络与时间同步。',
    path: '/writing/start-learn-linux/',
    date: '2014-09-23',
  },
];

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ site }) => {
  const base = (site ?? new URL('https://piscesvivian.github.io')).toString().replace(/\/$/, '');
  const items = posts
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${base}${p.path}</link>
      <guid>${base}${p.path}</guid>
      <pubDate>${new Date(p.date).toUTCString()}</pubDate>
      <description>${esc(p.description)}</description>
    </item>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Vivian · 桌面软件与本地 AI</title>
    <link>${base}/</link>
    <description>piscesvivian 的个人站点</description>
    <language>zh-CN</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
