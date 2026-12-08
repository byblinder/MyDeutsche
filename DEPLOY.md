# Deploying to Vercel — Deutschlernen

Step-by-step guide to publish the app and connect it to your domain (e.g. `deutsch.arkapp.com` if the root is already taken).

## Prerequisites

- Account on [vercel.com](https://vercel.com)
- Supabase project already created (the one you use locally)
- GitHub repo **recommended** (Vercel deploys automatically on every push)

---

## 1. Push the code to GitHub

If you have no remote yet:

```bash
# On github.com create an empty repo (e.g. deutsch-app)
git add .
git commit -m "Deutschlernen app ready for production"
git remote add origin git@github.com:YOUR_USER/deutsch-app.git
git push -u origin main
```

---

## 2. Import into Vercel

1. [vercel.com/new](https://vercel.com/new) → **Import Git Repository**
2. Pick the repo
3. Framework: **Next.js** (auto-detected)
4. **Do not change** Build Command (`npm run build`) or Output Directory
5. Before **Deploy**, open **Environment Variables** and add:

| Variable | Environment | Required? |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Production, Preview, Development | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Production, Preview, Development | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Production, Preview, Development | Yes (AI + API) |
| `GROQ_API_KEY` | Production, Preview, Development | Yes (if you use Groq) |
| `GROQ_MODEL` | Production, Preview, Development | Optional (`openai/gpt-oss-120b`) |
| `OPENAI_API_KEY` | Production, Preview, Development | Only if you don't use Groq |

Copy the values from your local `.env.local`.

**Do not upload** `DATABASE_URL` to Vercel: you only use it on your machine for migrations.

6. Click **Deploy** and wait ~2 minutes.

Your app will be at a URL like `https://deutsch-app-xxxxx.vercel.app`

---

## 3. Database (one time only)

From **your machine**, with `.env.local` pointing to the same production Supabase:

```bash
npm run db:migrate
npm run db:seed
```

This creates the tables and loads vocabulary, lessons and situations.

---

## 4. Supabase Auth (important)

In the [Supabase Dashboard](https://supabase.com/dashboard) → your project → **Authentication** → **URL Configuration**:

| Field | Value |
|---|---|
| **Site URL** | `https://YOUR-DOMAIN` (e.g. `https://deutsch.arkapp.com`) |
| **Redirect URLs** | Add both: |
| | `https://YOUR-DOMAIN/**` |
| | `https://deutsch-app-xxxxx.vercel.app/**` |

Without this, email login may fail in production.

Optional: **Authentication → Providers → Email** — choose whether email confirmation is on or off (in dev it is sometimes turned off because of rate limits).

---

## 5. Custom domain (arkapp)

If `arkapp.com` (or your root domain) already points to another site, use a **subdomain**:

1. Vercel → your project → **Settings** → **Domains**
2. Add `deutsch.arkapp.com` (or `app.arkapp.com`, `learn.arkapp.com`, etc.)
3. Vercel shows you the DNS record. At your provider (Cloudflare, Namecheap, etc.):

| Type | Name | Value |
|---|---|---|
| **CNAME** | `deutsch` | `cname.vercel-dns.com` |

4. Wait for DNS propagation (minutes or hours)
5. Vercel enables HTTPS automatically
6. Update the **Site URL** in Supabase to the final domain

---

## 6. PWA on Android

1. Open the production URL in **Chrome**
2. Menu **⋮** → **Add to Home screen**
3. The service worker only registers in production (`NODE_ENV=production`)

---

## 7. Later deployments

With GitHub connected, every `git push` to `main` redeploys by itself.

To deploy from the terminal (alternative):

```bash
npm i -g vercel@latest
vercel login
vercel --prod
```

Environment variables are set in the dashboard or with:

```bash
vercel env add NEXT_PUBLIC_SUPABASE_URL production
```

---

## Quick checklist

- [ ] Repo on GitHub
- [ ] Project imported into Vercel
- [ ] 4–6 environment variables in Vercel
- [ ] First deploy OK (`npm run build` passes)
- [ ] `npm run db:migrate` + `npm run db:seed` run
- [ ] Site URL + Redirect URLs in Supabase
- [ ] (Optional) CNAME subdomain → Vercel
- [ ] Test sign-up, login, cards and AI on the production URL

---

## Common problems

| Symptom | Fix |
|---|---|
| Blank screen / Supabase error | `NEXT_PUBLIC_*` missing in Vercel, or redeploy after adding them |
| Login does not work | Check Redirect URLs in Supabase |
| AI does not generate | `GROQ_API_KEY` or `SUPABASE_SERVICE_ROLE_KEY` missing in Vercel |
| No content | Run `npm run db:seed` against the production Supabase |
| PWA does not install in dev | Expected: it installs only from the production URL |
