import { defineConfig } from 'astro/config';
import site from './src/data/site.json' with { type: 'json' };

export default defineConfig({
  site: site.url,
  // Inline the CSS so the first paint needs no extra request.
  build: { inlineStylesheets: 'always' },
  // Listen on every interface so the Mac reaches the dev server in the VM.
  server: { host: '0.0.0.0', port: 3000 },
  // Keep screenshots of the dev server the same as the built site.
  devToolbar: { enabled: false },
});
