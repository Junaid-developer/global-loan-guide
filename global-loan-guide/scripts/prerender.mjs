import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const DIST_DIR = path.resolve('dist');
const SITE_ORIGIN = 'https://global-loan-guide.vercel.app';

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);

const server = await createServer({
  configFile: path.resolve('vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const [{ default: App }, { ROUTE_LIST, findRouteByPath }, { EDUCATIONAL_GUIDES }] =
    await Promise.all([
      server.ssrLoadModule('/src/App.jsx'),
      server.ssrLoadModule('/src/data/routes.js'),
      server.ssrLoadModule('/src/data/guidesData.js'),
    ]);

  const paths = [
    ...ROUTE_LIST.map((route) => route.path),
    ...EDUCATIONAL_GUIDES.map((guide) => `/guides/${guide.id}`),
  ];
  const uniquePaths = [...new Set(paths)];
  const template = await readFile(path.join(DIST_DIR, 'index.html'), 'utf8');

  for (const routePath of uniquePaths) {
    const route = findRouteByPath(routePath);
    const title = route.title.includes('Global Loan Guide')
      ? route.title
      : `${route.title} | Global Loan Guide`;
    const canonical = `${SITE_ORIGIN}${routePath}`;
    const appHtml = renderToString(createElement(App, { initialPath: routePath }));

    let html = template.replace(
      '<div id="root"></div>',
      `<div id="root">${appHtml}</div>`,
    );
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
    html = html.replace(
      /(<meta\s+name="description"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escapeHtml(route.description)}$2`,
    );
    html = html.replace(
      /(<meta\s+property="og:title"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escapeHtml(title)}$2`,
    );
    html = html.replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escapeHtml(route.description)}$2`,
    );
    html = html.replace(
      /(<meta\s+property="og:url"\s+content=")[^"]*("\s*\/?>)/,
      `$1${escapeHtml(canonical)}$2`,
    );
    html = html.replace(
      /(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?>)/,
      `$1${escapeHtml(canonical)}$2`,
    );

    const outputPath = routePath === '/'
      ? path.join(DIST_DIR, 'index.html')
      : path.join(DIST_DIR, routePath.slice(1), 'index.html');
    await mkdir(path.dirname(outputPath), { recursive: true });
    await writeFile(outputPath, html, 'utf8');
  }

  console.log(`Pre-rendered ${uniquePaths.length} routes to static HTML.`);
} finally {
  await server.close();
}
