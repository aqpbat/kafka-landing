// Post-deploy checks of the live site (GEO/SEO basics).
// Usage: node scripts/check-live.mjs [base-url]   (default https://kafka.kz)
// Compares the live sitemap with dist/sitemap.xml, then checks every URL:
// status, robots meta, canonical, JSON-LD; plus robots.txt AI bots, llms.txt,
// 404 noindex, GSC/IndexNow files and an OAI-SearchBot user-agent request.
import { readFile } from 'node:fs/promises';

const base = (process.argv[2] || 'https://kafka.kz').replace(/\/$/, '');
const get = async (p, opts) => {
  const r = await fetch(base + p, opts);
  return { status: r.status, text: await r.text() };
};
let fail = 0;
const ok = (name, cond, extra = '') => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}${extra ? ' — ' + extra : ''}`);
  if (!cond) fail++;
};

const robots = await get('/robots.txt');
ok('robots.txt 200', robots.status === 200);
for (const bot of ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot']) {
  ok(`robots.txt allows ${bot}`, new RegExp(`User-agent: ${bot}\\nAllow: /`).test(robots.text));
}
ok('robots.txt sitemap line', robots.text.includes(`Sitemap: ${base}/sitemap.xml`));
ok('llms.txt 200', (await get('/llms.txt')).status === 200);

const local = await readFile(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const want = [...local.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const sm = await get('/sitemap.xml');
const live = [...sm.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
ok('live sitemap = dist sitemap', want.length === live.length && want.every((u) => live.includes(u)), `${live.length}/${want.length} URLs`);

const faqPages = new Set(['/', '/integrations/rkeeper', '/pricing', '/integrations/iiko', '/integrations/wolt', '/integrations/glovo', '/integrations/yandex', '/qr-menu', '/whatsapp-ai']);
for (const u of want) {
  const p = u.slice(base.length) || '/';
  const r = await get(p);
  ok(`${p} 200`, r.status === 200);
  ok(`${p} index,follow`, /name="robots" content="index, follow/.test(r.text));
  ok(`${p} canonical`, r.text.includes(`rel="canonical" href="${u}"`));
  const ld = r.text.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  let graph = [];
  try { graph = JSON.parse(ld[1])['@graph']; } catch {}
  ok(`${p} JSON-LD`, graph.some((n) => n['@type'] === 'Organization'));
  if (faqPages.has(p)) ok(`${p} FAQPage`, graph.some((n) => n['@type'] === 'FAQPage' && n.mainEntity?.length >= 7));
}

const home = await get('/');
ok('home description mentions OSU Technology', home.text.includes('от OSU Technology'));
ok('home SoftwareApplication', home.text.includes('"@type":"SoftwareApplication"'));
ok('404.html noindex', /name="robots" content="noindex/.test((await get('/404.html')).text));
ok('unknown URL -> 404', (await fetch(base + '/nonexistent-page-xyz')).status === 404);
ok('GSC verification file', (await get('/google0985cde14264fa81.html')).status === 200);
ok('IndexNow key file', (await get('/e61acb5fbcfcbd5ecaaa3126cd9c9050.txt')).status === 200);
const ua = await fetch(base + '/', { headers: { 'User-Agent': 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot' } });
ok('OAI-SearchBot user-agent -> 200', ua.status === 200);

console.log(fail ? `\n${fail} check(s) FAILED` : '\nAll checks passed');
process.exit(fail ? 1 : 0);
