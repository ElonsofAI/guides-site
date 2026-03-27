import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';

/** Inline Astro integration: runs `pagefind --site <outDir>` after every build.
 *  Indexes only content inside data-pagefind-body elements.
 *  Equivalent to the astro-pagefind community package but with no extra dep.
 */
function pagefindIntegration() {
  return {
    name: 'pagefind',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const { execFileSync } = await import('node:child_process');
        // dir is a URL — convert to a filesystem path
        const siteDir = new URL(dir).pathname;
        logger.info(`Running pagefind on ${siteDir}`);
        try {
          execFileSync(
            'npx',
            ['pagefind', '--site', siteDir],
            { stdio: 'inherit' }
          );
          logger.info('Pagefind indexing complete.');
        } catch (err) {
          logger.warn(`Pagefind indexing failed: ${err}`);
        }
      },
    },
  };
}

export default defineConfig({
  output: 'static',
  adapter: vercel(),
  integrations: [pagefindIntegration()],
  vite: {
    plugins: [tailwindcss()],
    build: {
      rollupOptions: {
        // pagefind.js is generated post-build — tell Rollup to leave the
        // dynamic import alone so the browser loads it at runtime.
        external: ['/pagefind/pagefind.js'],
      },
    },
  },
  server: {
    headers: {
      'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '1; mode=block',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
});
