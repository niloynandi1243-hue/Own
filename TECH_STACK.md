# Tech stack

| Layer | Choice | Why |
|---|---|---|
| UI | React 18 + TypeScript (strict) | requested; typed content models for the CMS later |
| Build | Vite 5 | fast, simple static output |
| Routing | react-router-dom 6 | clean URLs; SPA redirects supplied for hosting |
| Styling | Plain modern CSS with tokens | no runtime cost, easy theming and Bengali tuning |
| i18n | Small typed dictionary + context | two languages only; no heavy library |
| Backend (Step 10-11) | Supabase (Postgres, Auth, Storage, RLS) | one service for CMS, forms, uploads and login |
| Hosting | Netlify or Vercel | static hosting with SPA rewrites; GitHub Pages cannot run the backend |

## Security rules
- Only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` go to the browser. The anon key is safe only with Row Level Security on every table.
- No service-role key in the frontend or the repo.
- Admin routes require Supabase Auth and an allow-listed admin user; checked again by RLS, not only in the UI.
- All CMS rich text is sanitised before render (Step 11/12).
