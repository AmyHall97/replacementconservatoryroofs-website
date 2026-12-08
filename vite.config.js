import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

// Clean URLs in Vite dev + preview (Bolt's preview), matching Cloudflare's
// html_handling "auto-trailing-slash" behaviour in production.
const rewrites = {
  '/price-guide': '/price-guide.html',
  '/price-guide/': '/price-guide.html',
  '/guide-price': '/price-guide.html',
  '/guide-price/': '/price-guide.html',
};

function cleanUrls() {
  const middleware = (req, _res, next) => {
    if (req.url) {
      const [path, query] = req.url.split('?');
      const target = rewrites[path];
      if (target) req.url = target + (query ? `?${query}` : '');
    }
    next();
  };
  return {
    name: 'clean-urls',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  root,
  base: '/',
  plugins: [cleanUrls()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 0,
    rollupOptions: {
      input: {
        main: resolve(root, 'index.html'),
        priceGuide: resolve(root, 'price-guide.html'),
        guidePrice: resolve(root, 'guide-price.html'),
        notFound: resolve(root, '404.html'),
      },
    },
  },
  server: { host: true },
  preview: { host: true },
});
