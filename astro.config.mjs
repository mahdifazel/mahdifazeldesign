import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

// Browsers keep /img and /video for 30 days (vercel.json). This adds a short hash of
// each file to its address in the built pages, so a replaced file shows up at once.
const versionedMedia = {
  name: 'versioned-media',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      const seen = new Map();
      const version = (path) => {
        if (!seen.has(path)) {
          const file = join(root, path);
          seen.set(path, existsSync(file) ? `${path}?v=${createHash('sha256').update(readFileSync(file)).digest('hex').slice(0, 8)}` : path);
        }
        return seen.get(path);
      };
      for (const name of readdirSync(root, { recursive: true })) {
        if (!name.endsWith('.html')) continue;
        const page = join(root, name);
        writeFileSync(page, readFileSync(page, 'utf8').replace(/(?<==")\/(?:img|video)\/[\w./-]+(?=")/g, version));
      }
    },
  },
};

// Static output: Vercel detects Astro and needs no adapter or extra settings.
export default defineConfig({
  site: 'https://www.mahdifazel.design',
  build: { inlineStylesheets: 'auto' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // The preview is served from plain files, where addresses carry no version.
  integrations: process.env.PUBLIC_PREVIEW ? [] : [versionedMedia],
});
