# Astro site (GitHub Pages)

From the workspace root:

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

For a GitHub **Project** site (`user.github.io/repo/`) set base when building:

```bash
GHP_SITE=https://YOURNAME.github.io GHP_BASE=/YOUR-REPO/ npm run build
```

Posts come from the workspace `posts/` folder. Markdown written in Emprint shows up on the site automatically.

`drafts/` is gitignored and is therefore excluded from the site.

Images under `assets/` are synced into `public/assets/` at build time. Reference them with absolute paths like `/assets/images/foo.png`.

## GitHub Pages (automatic)

This repo includes `.github/workflows/deploy-astro-gh-pages.yml`. Pushes to `main` build Astro and publish to Pages.
Emprint configures the Pages build source to **GitHub Actions** automatically when the workspace is created. If that step fails (token lacks scope, org policy, etc.), open the repo's **Settings → Pages** and switch the build source to **GitHub Actions** manually.

Emprint's GitHub sign-in must approve **`repo`**, **`workflow`**, and **`delete_repo`** OAuth scopes.