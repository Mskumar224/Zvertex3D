# Zvertex3D v3.0 — Start here

## Before you begin
- Install Node.js 20 LTS.
- Extract this ZIP to a folder such as `C:\Projects\Zvertex3D`.
- Open the extracted `Zvertex3D-v3.0.0` folder in VS Code.
- Do not upload `.env` files, API keys, SMTP passwords or database secrets to GitHub or share them in chat.

## Run the frontend
Open a VS Code terminal and run:

```powershell
cd client
npm install
Copy-Item .env.example .env
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). The frontend calls the local API at `http://localhost:5000/api` by default in development.

## Run the backend (for quote email, preview generation and account/vendor features)
Open a second terminal:

```powershell
cd server
npm install
Copy-Item .env.example .env
```

Edit `server/.env` with your real SMTP, JWT and Supabase settings. Do not guess these values. Then run:

```powershell
npm run dev
```

If the server package has no `dev` script, use `npm start`. Confirm `http://localhost:5000/health` responds before testing the quote workflow.

## Production setup
- Frontend: Netlify, base directory `client`, build command `npm run build`, publish directory `dist`.
- Domain: Hostinger is registrar only. Add the domain in Netlify and copy the DNS records Netlify provides into Hostinger DNS Zone.
- Backend: keep the API on its configured Node hosting service (the current deployment guide describes Render).
- Database: this codebase is configured around Supabase/PostgreSQL. It is not currently a MongoDB application.

## Important audit notes
- The homepage is `/`; the product/model catalogue is `/marketplace`.
- The frontend uses React + Vite + Material UI 7 + Emotion for shared theme/components, with custom CSS for the responsive brand layout and Lucide icons.
- Check that `info@zvertex3d.com` is an active mailbox and SMTP is configured before publishing forms.
- Verify the phone number, physical address, service scope, material availability and actual sample photos before launch.
- Sample catalogue illustrations and showcase images should be replaced with actual Zvertex project photos where applicable. Do not represent concept illustrations as completed client work.
