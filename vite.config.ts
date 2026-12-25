import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_TYPE,
  OG_IMAGE_WIDTH,
  OG_LOCALE,
  OG_SITE_NAME,
  PRERENDER_ROUTES,
  type StaticRouteMeta,
  buildCanonicalUrl,
  buildOgImageUrl,
} from './data/routeSeoData';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteMeta(html: string, route: StaticRouteMeta): string {
  const canonicalUrl = buildCanonicalUrl(route.path);
  const ogImageUrl = buildOgImageUrl(route.ogImageFile);
  const title = escapeHtmlAttr(route.title);
  const description = escapeHtmlAttr(route.description);
  const imageAlt = escapeHtmlAttr(route.ogImageAlt);
  const siteName = escapeHtmlAttr(OG_SITE_NAME);

  return html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${description}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:site_name" content="${siteName}" />`
    )
    .replace(
      /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:locale" content="${OG_LOCALE}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:type" content="${route.ogType}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${title}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${description}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${ogImageUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`
    )
    .replace(
      /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`
    )
    .replace(
      /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:type" content="${OG_IMAGE_TYPE}" />`
    )
    .replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image:alt" content="${imageAlt}" />`
    )
    .replace(
      /<meta\s+name="twitter:card"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:card" content="summary_large_image" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${title}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${description}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${ogImageUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image:alt" content="${imageAlt}" />`
    );
}

function staticRouteMetaPrerenderPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'static-route-meta-prerender',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDir);
      const indexPath = path.join(distRoot, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const rootHtml = fs.readFileSync(indexPath, 'utf-8');

      // Rutas absolutas para que cualquier subruta prerenderizada y 404.html
      // resuelvan los bundles JS/CSS de Vite sin importar la profundidad de la URL.
      const absoluteAssetHtml = rootHtml
        .replace(/(src|href)="\.\/assets\//g, '$1="/assets/')
        .replace(/(src|href)='\.\/assets\//g, "$1='/assets/")
        .replace(/(src|href)="\.\/images\//g, '$1="/images/')
        .replace(/(src|href)="\.\/(favicon|apple-touch-icon|site\.webmanifest)/g, '$1="/$2');

      // En subrutas quitamos el preload exclusivo del emblema hero de la Home
      const subrouteBaseHtml = absoluteAssetHtml.replace(
        /\s*<!-- Preload LCP Hero Emblem \(WebP responsive\) -->[\s\S]*?<link[^>]+logo-390\.webp[^>]*\/>\s*/i,
        '\n'
      );

      // 1) Sincronizar dist/index.html desde la fuente única de verdad (/)
      const homeRoute = PRERENDER_ROUTES.find((r) => r.path === '/');
      if (homeRoute) {
        fs.writeFileSync(indexPath, injectRouteMeta(rootHtml, homeRoute), 'utf-8');
      }

      // 2) Fallback SPA para GitHub Pages (cualquier ruta directa o recarga)
      fs.writeFileSync(path.join(distRoot, '404.html'), subrouteBaseHtml, 'utf-8');

      // 3) HTML prerenderizado inicial con metadatos completos para cada ruta interna
      for (const route of PRERENDER_ROUTES) {
        if (route.path === '/') continue;
        const slug = route.path.replace(/^\/+|\/+$/g, '');
        if (!slug) continue;

        const routeHtml = injectRouteMeta(subrouteBaseHtml, route);
        const routeDir = path.join(distRoot, slug);
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), staticRouteMetaPrerenderPlugin()],
  optimizeDeps: {
    include: ['leaflet'],
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: true,
    hmr: process.env.DISABLE_HMR !== 'true',
  },
  base: './',
});
