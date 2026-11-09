# Zvertex3D

Zvertex3D is a React/Vite manufacturing marketplace and image-to-STL workflow.

## Production architecture

Browser → Netlify (React frontend) → Render (Express API) → Supabase PostgreSQL

The backend keeps the Supabase service-role key private. The browser never receives that key.

## Main functionality

- Image-to-STL model generation
- 3D STL preview and download
- Customer signup, email verification and login
- Vendor applications and storefronts
- Admin vendor approval/featured controls
- Manufacturing order requests
- Vendor order dashboard
- Email notifications through optional SMTP

## Setup

1. Run `server/supabase/schema.sql` in Supabase SQL Editor.
2. Create `server/.env` from `server/.env.example` for local development.
3. Put your Supabase URL and server-only service-role key in `server/.env`.
4. Run `npm install` inside `server` and `client`.
5. Start backend with `npm run dev` inside `server`.
6. Start frontend with `npm run dev` inside `client`.

See `DEPLOYMENT.md` for Supabase, GitHub, Render and Netlify setup.

## v2.5.1 website refresh

- Home now leads with Zvertex3D's AI + robotics / future manufacturing direction.
- Added a role-based **Who are you?** journey with 16 industry solution pages.
- Project intake accepts photos, STL, STEP/STP, CAD/drawing formats and PDF references.
- Photo uploads can generate a **temporary in-browser 360° STL relief preview** without storing the model in Supabase.
- Project requests and administrative notifications are routed to **info@zvertex3d.com**. All transactional email uses **info@zvertex3d.com** as the sender and reply-to address; configure SMTP credentials for this mailbox in the server environment.
- Website failure fallback message: **"We got you — our team will reach you soon."**
- Added the Hyderabad address and a dedicated vendor application path: `/vendor/register`.
- The supplied Zvertex reference sheets are included in `client/public/brand/` and used in the Why Zvertex section.


## v2.5.1 AI + Robotics refresh
- Industry pages generate two field-specific AI concept visuals on demand (with fallback imagery).
- 20+ industry/department/market paths including Cultural & Heritage, Film/Production Props, Gifting, Interior Design and Events.
- Website visit email alerts, branded transactional emails and direct project intake are enabled.
- Render + Netlify deployment steps are in `DEPLOYMENT.md`.


## v2.7 Marketplace UI update
- Marketplace-style 3D model catalog is now the default landing page at `/`.
- The corporate home page is available at `/company`.
- Refined responsive catalog styling with a professional deep-teal, slate, and cool-white palette.
- Existing vendor approval, API/database integration, public vendor storefronts, and catalog management flows are retained.


## v3.1.0 — Corporate manufacturing website refresh

- Rebuilt the homepage around a restrained, photo-led industrial manufacturing presentation.
- Removed the rotating hero carousel and decorative AI/orbit illustration from the landing page.
- Uses supplied photographs of physical printed models and samples; application photographs are clearly described as examples, not customer case studies.
- Reorganized capabilities, application examples, industries, process and contact information.
- Updated navigation anchors and SEO description.
- Retained existing project upload, marketplace, vendor, authentication and backend workflows.

- Industry pages no longer request remote AI-generated images; they use supplied physical sample photography and application text.
- Future-project roadmap is text-led and clearly separates future directions from currently offered services.
- Marketplace sample references use photographs of physical models; approved vendor listings continue to load from the API.


## v3.2.0 manufacturing positioning

The landing page presents Zvertex as an engineering-led additive and hybrid manufacturing partner. FDM/FFF is identified as the current in-house process; SLA/DLP/MSLA, SLS/MJF, metal additive manufacturing, CNC machining, metal fabrication, moulding and other specialist processes are clearly identified as partner-enabled or project-coordinated routes. See `IMAGE_CREDITS.md` for representative process-image attribution.
