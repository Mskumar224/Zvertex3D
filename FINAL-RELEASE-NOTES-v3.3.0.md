# Zvertex3D Website v3.3.0 — Final release notes

## Marketplace
- Rebuilt as a manufacturing-first catalogue with 9 capability cards and an expanded sample/reference catalogue.
- Every capability and sample listing has a dedicated local image, including both metal and non-metal manufacturing examples.
- Includes process descriptions, application categories, search/filter controls, enquiry paths and manufacturing-partner callout.

## Future Projects
- Rebuilt as an image-led roadmap for e-mobility, robotics, drones/aerospace, semiconductor support and film-production props.
- Each roadmap direction includes a representative image, scope, development stage and project enquiry path.

## Website content and contact
- The home page explains what Zvertex3D does, why clients should work with the company, and its purpose.
- Presents multi-technology additive manufacturing and complementary/hybrid routes: CNC machining, metal fabrication, silicone tooling and casting, injection moulding, jigs/fixtures and film props.
- No printer-count or build-volume claims are used.
- Primary public email, mail sender, reply-to and admin notification address: info@zvertex3d.com.

## Image note
New Marketplace and Future Projects images are representative AI-generated manufacturing imagery, not claims of Zvertex-owned equipment, completed customer orders or partner facilities. Original project photographs should replace these over time where available. See IMAGE_CREDITS.md.

## Build and deployment
From the `client` directory run `npm install` then `npm run build`. Configure the backend SMTP settings in `server/.env` (see `server/.env.example`) before expecting automated email delivery.
