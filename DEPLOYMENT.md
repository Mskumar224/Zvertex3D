# Zvertex3D v2.5.0 — Supabase + GitHub + Netlify + Render

## 1. Supabase PostgreSQL

Create/open your Supabase project and run **`server/supabase/schema.sql`** in **SQL Editor**.

The application uses these tables:
- `users`
- `vendors`
- `model_assets`
- `orders`

RLS is enabled. The Express backend uses the **server-only service-role key**, so privileged operations stay on Render. Never expose that key in React, Netlify, GitHub, or chat.

Supabase's current React documentation uses a project URL and publishable key for browser-side integrations. This Zvertex3D build intentionally keeps database access behind the existing Render API because the app also needs image processing, STL generation, email, custom JWT sessions and admin/vendor workflows. citeturn0search0turn0search12

## 2. Local backend

Copy:
`server/.env.example` → `server/.env`

Set:
`SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co`
`SUPABASE_SERVICE_ROLE_KEY=YOUR_SERVER_ONLY_KEY`
`JWT_SECRET=YOUR_RANDOM_SECRET`
`CLIENT_URL=http://localhost:5173`

Then:
```powershell
cd server
npm install
npm run dev
```

Test:
`http://localhost:5000/health`

Expected database value:
`supabase-postgresql`

## 3. Local frontend

Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

Then:
```powershell
cd client
npm install
npm run dev
```

## 4. Render

Deploy the repository to Render using the root `render.yaml`.

Render service settings:
- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Health Check: `/health`

Environment variables:
- `NODE_ENV=production`
- `PORT=10000`
- `SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY=<service role key>`
- `JWT_SECRET=<strong secret>`
- `CLIENT_URL=https://YOUR-NETLIFY-DOMAIN.netlify.app`
- SMTP variables if email is enabled

Do NOT add `MONGO_URI`, `MONGODB_URI`, or any MongoDB configuration. MongoDB/Mongoose has been removed from this codebase.

## 5. Netlify

Netlify uses `netlify.toml`.

- Base directory: `client`
- Build command: `npm run build`
- Publish directory: `dist`
- Node: 20

Environment variable:
`VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`

Redeploy after changing environment variables.

## 6. GitHub from VS Code

From the project root:
```powershell
git init
git branch -M main
git add .
git commit -m "Migrate Zvertex3D to Supabase PostgreSQL"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

If a remote already exists:
```powershell
git remote -v
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

GitHub recommends staging, committing and pushing from the local repository; never commit passwords or API keys. citeturn0search5turn0search10

## 7. What connects to what

Customer browser
→ Netlify React app
→ `VITE_API_URL`
→ Render Express API
→ `SUPABASE_URL` + service-role key
→ Supabase PostgreSQL

For the public project-intake workflow:
Browser uploads a file → Render processes it in memory → photo-to-STL generation (when requested) returns a temporary base64 STL to the browser → the 360° viewer uses a browser Blob URL → the project request is emailed to `info@zvertex3d.com`. The uploaded file is not written to Supabase.

Legacy vendor/account/order routes remain available when Supabase is configured. The public quote workflow does not depend on them.

For authentication:
Render stores password hashes and verification tokens in Supabase `users`; the browser receives only the JWT session token.

## 8. Admin account

On Render or locally, set:
`ADMIN_EMAIL`
`ADMIN_PASSWORD`

Then run:
```powershell
npm run seed:admin
```

Never put the admin password in GitHub.


## Render production environment (v2.5.1)
Set these variables on the `zvertex3d-api` Render service:
- `SUPABASE_URL` = Supabase Project URL
- `SUPABASE_SECRET_KEY` = Supabase Secret key (server-only)
- `JWT_SECRET` = long random value
- `CLIENT_URL` = `https://zvertex3d.com,https://www.zvertex3d.com`
- `SMTP_USER` = `info@zvertex3d.com`
- `SMTP_PASS` = Google Workspace App Password for `info@zvertex3d.com`
- `MAIL_FROM` = `Zvertex3D <info@zvertex3d.com>`
- `ADMIN_EMAIL` = `info@zvertex3d.com`

Use Node 20.x and redeploy. The public project-intake and temporary 3D-preview workflow does not require Supabase. If Supabase is unavailable, `/health` still returns `ok: true` with `database: optional/disconnected`; vendor/admin/account features require Supabase.

For project emails, make sure the Google Workspace mailbox `info@zvertex3d.com` can send through SMTP with an App Password. The website sends the uploaded project file directly to `info@zvertex3d.com` and does not save that file in the customer database.

## Netlify
Set `VITE_API_URL` to `https://zvertex3d-api.onrender.com/api`, then trigger a new deploy.

## 10. Remove the Netlify "Powered by Netlify" badge
The badge is **not in this source code**. Netlify injects it at the edge after the site is built, so removing HTML/React footer code does not remove it. For the live site, open the Netlify project and go to:

**Project configuration → General → Powered by Netlify badge → Off → Save**

No redeploy is required for this setting change. This is the supported Netlify method for removing the badge for all visitors. See the official documentation: https://docs.netlify.com/manage/projects/powered-by-netlify-badge/

Do not add a fake CSS overlay or JavaScript hack to hide it; the Netlify project setting is cleaner and survives future deploys.

## 11. Frontend visual update
The homepage now uses the supplied Zvertex3D product photos from `client/public/showcase/`. The new homepage includes:
- rotating hero project photography
- clickable hero slide indicators
- dark premium visual system and responsive mobile layout
- interactive "What we do" category filters
- photo-backed service/category grid
- animated real-work showcase
- robotics/STEM feature section
- medical/dental high-detail section
- mobile-first responsive spacing and navigation styling

After pulling the new code, run `npm install` and `npm run build` inside `client` before deployment.

## Current production deployment checklist

### Render API
1. Create a **Web Service** from the Git repository. Root directory: `server`.
2. Runtime: Node. Build command: `npm install`. Start command: `npm start`.
3. Set `PORT=10000` and `NODE_ENV=production`.
4. Add SMTP variables exactly as in `server/.env.example`: `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`, `SMTP_USER=info@zvertex3d.com`, `SMTP_PASS=<Google Workspace App Password>`, `MAIL_FROM=Zvertex3D <info@zvertex3d.com>`, `ADMIN_EMAIL=info@zvertex3d.com`.
5. Set `CLIENT_URL` to the live Netlify URL during first deployment, then include your custom domains: `https://YOUR-SITE.netlify.app,https://zvertex3d.com,https://www.zvertex3d.com`.
6. Supabase remains optional for the **file/quote email workflow**, but account/vendor features still require your Supabase variables.
7. Confirm `https://YOUR-RENDER-SERVICE.onrender.com/health` returns JSON with `ok: true`.

### Netlify frontend
1. Import the same Git repository into Netlify.
2. Base directory: `client`. Build command: `npm run build`. Publish directory: `dist`.
3. Add `VITE_API_URL=https://YOUR-RENDER-SERVICE.onrender.com/api`.
4. Deploy.
5. After the first deployment, open the Netlify site URL and test: home → industry → configure → quote email.
6. Add your custom domain `zvertex3d.com` in Netlify DNS/domain settings.
7. Once the custom domain is active, keep the Render `CLIENT_URL` values for both `https://zvertex3d.com` and `https://www.zvertex3d.com`.

### Email workflow now included
- Website visit notification → `info@zvertex3d.com` (once per browser session).
- Signup → verification + welcome email.
- Email verification → verification-success email.
- Sign in → sign-in confirmation email to the signed-in account.
- Vendor application → applicant confirmation + admin notification.
- Project/quote request → admin email with attachment + customer confirmation.
- The website never stores uploaded project files in a customer database.

### Visitor notification privacy note
The website cannot know a guest's name, email or phone merely from opening a page. The visit alert therefore includes request/browser details such as page, time, IP, user-agent, referrer and screen size; name/email are included only when the visitor is already signed in.


## v3.0 — Hostinger domain + Netlify frontend

The current frontend is deployed on Netlify; Hostinger is the domain registrar only. You do not need to buy Hostinger web hosting for the React frontend. In Netlify, add `zvertex3d.com` and `www.zvertex3d.com` under the site's domain management, then use the exact DNS records Netlify displays in Hostinger → DNS Zone. Commonly this means an apex A record and a `www` CNAME, but use the values shown for your Netlify site rather than copying values from another project. Remove conflicting parking/forwarding records, wait for DNS propagation, then enable HTTPS in Netlify.

Keep the existing backend service separately hosted (currently documented as Render) and set its `CLIENT_URL` to both production domains. Keep `VITE_API_URL` in Netlify pointed at the deployed API. Never place SMTP passwords, JWT secrets or database service keys in frontend environment variables.

### Important stack audit
The v2.9 source did not include Material UI; v3.0 adds MUI 7 and Emotion for shared theming and key interface controls while retaining custom CSS for the brand layout. The backend documentation and source indicate Supabase/PostgreSQL rather than MongoDB. Do not add a second database or buy hosting based on older project assumptions.
