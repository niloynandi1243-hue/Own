# Deployment

## GitHub
```bash
git init && git add . && git commit -m "Step 00: project foundation"
git branch -M main
git remote add origin <YOUR_REPO_URL>
git push -u origin main
```

## Netlify (recommended)
1. Import the GitHub repo. Build command `npm run build`, publish directory `dist`.
2. `public/_redirects` already provides the SPA fallback.
3. Add environment variables in the Netlify dashboard (see `.env.example`). Never commit them.

## Vercel
Same build settings; `vercel.json` provides the SPA rewrite.

## Notes
- GitHub Pages alone cannot host the Admin/CMS backend. It would only suit the static public pages, and would need a hash router or a 404 fallback.
- Set `VITE_SITE_URL` before Step 12 (SEO, sitemap).
