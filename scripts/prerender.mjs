// Writes the finished words into dist/index.html, and makes sitemap.xml and robots.txt. Runs at the end of "npm run build".
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { describe, render } from '../.prerender/prerender.js';

// SITE_URL is the address that people should find. Without it, the one that Vercel gives the project
const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL: onVercel, VERCEL_ENV } = process.env;
const address = (SITE_URL || (onVercel ? `https://${onVercel}` : 'http://localhost:4173')).replace(/\/+$/, '');
const isPublic = VERCEL_ENV === undefined || VERCEL_ENV === 'production';

const fonts = readdirSync('dist/assets').filter(name => name.endsWith('.woff2'));
const head = [
	`<link rel="canonical" href="${address}/">`,
	`<meta property="og:url" content="${address}/">`,
	`<meta property="og:image" content="${address}/og.png">`,
	...isPublic ? [] : ['<meta name="robots" content="noindex">'],
	...fonts.map(name => `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin>`),
	`<script type="application/ld+json">${JSON.stringify(describe(address)).replaceAll('<', '\\u003c')}</script>`,
].join('\n\t');

const page = readFileSync('dist/index.html', 'utf8');
for (const mark of ['<!--head-->', '<!--app-->']) if (page.split(mark).length !== 2) throw new Error(`${mark} has to be in index.html once`);
writeFileSync('dist/index.html', page.replace('<!--head-->', () => head).replace('<!--app-->', () => render()));
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${address}/sitemap.xml\n`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n\t<url><loc>${address}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n</urlset>\n`);
rmSync('.prerender', { recursive: true });
console.log(`Written for ${address}`);
