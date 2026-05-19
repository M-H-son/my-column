import { defineConfig } from 'astro/config'

// site / base are populated by the deploy workflow via `actions/configure-pages`,
// which exports them as GHP_SITE / GHP_BASE. Locally these are empty, so Astro
// falls back to root-served URLs and `astro dev` works without configuration.
// For project pages (https://user.github.io/<repo>/) base will be "/<repo>/";
// for user/org pages it will be "/". Both are fine for Astro's BASE_URL.
const site = process.env.GHP_SITE || undefined
const base = process.env.GHP_BASE || undefined

export default defineConfig({
  site,
  base,
  server: {
    port: 4321,
    strictPort: false
  },
  // Generate static HTML — the workflow uploads the resulting `dist/` to Pages.
  output: 'static',
  // Astro will emit `posts/foo/index.html` for routes like `/posts/foo/`,
  // which is what GitHub Pages serves cleanly without rewrites. Internal links
  // therefore consistently use a trailing slash too.
  trailingSlash: 'always',
  compressHTML: true
})
