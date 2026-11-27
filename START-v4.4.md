# Zvertex3D v4.4 — complete integration source

This is the complete v4.3 integration archive with the password-reset patch merged into its original paths. It includes client, Netlify functions, legacy server, migrations and assets. No installed dependencies, credentials or compiled build are included.

## Local test
1. Extract into a new folder. Keep your previous project as backup.
2. In Supabase Authentication > URL Configuration keep the existing Site URL and add `http://localhost:8888/reset-password` and `https://zvertex3d.com/reset-password` to allowed redirects. Verify the recovery email template uses the Supabase confirmation URL and configure custom SMTP if required.
3. From the extracted root run `cd client`, `npm install`, `npm run build`, `cd ..`, `netlify link --name zvertex3dprinting`.
4. In PowerShell run `$env:PASSWORD_RECOVERY_ORIGIN="http://localhost:8888"` and `netlify dev`. Local recovery origin is allowed only when NETLIFY_DEV is true. Production uses https://zvertex3d.com.
5. Open http://localhost:8888/login, click Forgot password, request a link for your approved test partner, check inbox/spam, follow the link, enter and confirm a new password (12 characters minimum), then sign in. Verify the vendor dashboard and denial of admin access.
6. Existing database migrations are unchanged; do not rerun them if already applied. See START-v4.3.md for inherited setup and outstanding tests.

Recovery is also used for initial email verification before approval; resetting a password does not approve a vendor or change their role. Recovery email delivery depends on Supabase Auth SMTP, not the quotation mailer. No live email, frontend build or end-to-end tests were run for this merged archive. Node syntax and merge-marker checks were run. Payment, authorization and cloud deployment testing remain pending. Do not publish until these pass.
