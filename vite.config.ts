import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const OLIMPIADAS_META = {
  title: 'Olimpiadas Gauchas | Esgrima Criolla — Buenas y Santas',
  description:
    'Encuentro de destrezas criollas: visteo, chuza, boleadoras y clavada. Primera edición: 11 de octubre de 2026 en Santa Coloma, Quilmes. Lista de espera abierta.',
  canonical: 'https://esgrimacriolla.com/olimpiadas-gauchas',
  ogImage: 'https://i.imgur.com/tQQRD6x.jpeg',
};

function olimpiadasGithubPagesPlugin(): Plugin {
  let outDir = 'dist';

  return {
    name: 'olimpiadas-github-pages-static-routes',
    configResolved(config) {
      outDir = config.build.outDir || 'dist';
    },
    closeBundle() {
      const distRoot = path.resolve(process.cwd(), outDir);
      const indexPath = path.join(distRoot, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const rootHtml = fs.readFileSync(indexPath, 'utf-8');

      // Rutas absolutas para que /olimpiadas-gauchas, /olimpiadas-gauchas/ y 404.html
      // resuelvan los bundles JS/CSS de Vite sin importar la profundidad de la URL.
      const absoluteAssetHtml = rootHtml
        .replace(/(src|href)="\.\/assets\//g, '$1="/assets/')
        .replace(/(src|href)='\.\/assets\//g, "$1='/assets/");

      // 1) Fallback SPA para GitHub Pages (cualquier ruta directa o recarga)
      fs.writeFileSync(path.join(distRoot, '404.html'), absoluteAssetHtml, 'utf-8');

      // 2) HTML dedicado para /olimpiadas-gauchas (entrada directa HTTP 200, recarga y compartir en redes)
      const olimpiadasHtml = absoluteAssetHtml
        .replace(/<title>[\s\S]*?<\/title>/i, `<title>${OLIMPIADAS_META.title}</title>`)
        .replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="description" content="${OLIMPIADAS_META.description}" />`
        )
        .replace(
          /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
          `<link rel="canonical" href="${OLIMPIADAS_META.canonical}" />`
        )
        .replace(
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:url" content="${OLIMPIADAS_META.canonical}" />`
        )
        .replace(
          /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:title" content="${OLIMPIADAS_META.title}" />`
        )
        .replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:description" content="${OLIMPIADAS_META.description}" />`
        )
        .replace(
          /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
          `<meta property="og:image" content="${OLIMPIADAS_META.ogImage}" />`
        )
        .replace(
          /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:title" content="${OLIMPIADAS_META.title}" />`
        )
        .replace(
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:description" content="${OLIMPIADAS_META.description}" />`
        )
        .replace(
          /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
          `<meta name="twitter:image" content="${OLIMPIADAS_META.ogImage}" />`
        );

      const olimpiadasDir = path.join(distRoot, 'olimpiadas-gauchas');
      fs.mkdirSync(olimpiadasDir, { recursive: true });
      fs.writeFileSync(path.join(olimpiadasDir, 'index.html'), olimpiadasHtml, 'utf-8');
    },
  };
}

export default defineConfig({
  plugins: [react(), olimpiadasGithubPagesPlugin()],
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
