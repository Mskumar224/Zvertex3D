# Full source bundle — v4.2.1 release candidate
This is the complete tracked source from Zvertex3D-current.zip with all six v4.2.1 patch files overlaid. The Netlify function is the active backend; server/ is the legacy Express backend and is retained, not required for Netlify. No database reset or new migration is required for this overlay if migration-v4.2.sql was already applied.

## Windows PowerShell
Extract into a separate folder, then open that folder in VS Code. For a standalone local test, link to the existing Netlify project with `netlify link`, then run `cd client; npm ci; npm run build; cd ..; netlify dev`. Open http://localhost:8888. Do not create a VITE_API_URL pointing at the legacy server. Never put secret keys in frontend files.

For Git deployment, overlay this archive onto the existing Zvertex3D-Deploy clone on release-v4.2, retaining .git and .netlify. Review changes, build, commit, push the release branch, then use `netlify deploy --build` for a draft. Do not merge or publish until tests pass. Add https://zvertex3d.com/reset-password to Supabase redirect allowlist. Recovery currently targets the production domain, so a draft-only deployment cannot fully exercise the email link without a separate staging recovery configuration.

## Verification and limits
Node syntax check of Netlify function passed. Offline npm ci failed because zustand dependency was not cached; frontend build and live integration were not verified here. Test guest quotes with and without attachment, admin login and dashboard, vendor registration and verification, approval, assignment, vendor access isolation, and recovery. Existing duplicate vendor records require manual review; no records are deleted by this bundle. AI reconstruction is disabled; payment collection, maps-based allocation, secure file download/content validation and abuse protection remain incomplete. Do not claim production readiness or enable public file collection until security is reviewed. Existing SQL schema is retained for reference; do not rerun it on production.

The inherited legacy server lockfile contained merge markers in version and engine metadata; these were resolved to match server/package.json. Legacy dependency installation was not tested.
