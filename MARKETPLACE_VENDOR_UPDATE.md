# Marketplace and Vendor Mini-Website Update

This update introduces a Printables-inspired catalog interface and expands the approved-vendor storefront workflow.

## Marketplace
- Responsive four-column desktop model grid, category navigation, search, sorting, file-type badges, maker cards, and save/like controls.
- Catalog includes illustrative Zvertex3D concept listings to demonstrate the interface. These entries are display examples and are not a promise that a downloadable CAD file is attached.
- Approved vendor catalog entries are loaded from the existing `/api/vendors` endpoint and displayed alongside the demonstration listings.

## Vendor dashboard and mini-website
- Vendor can add/edit/remove multiple catalog listings, each with name, category, description, image URL, file types, model URL, product details URL, and optional INR price.
- Listings are saved to the existing vendor `products` JSON field through the existing authenticated vendor update endpoint.
- Vendor dashboard shows approval status. A pending vendor's public mini-store remains hidden; once approved by an administrator, their public mini-website is served at `/store/:slug` and is discoverable in the marketplace.
- Storefront displays the vendor profile and product catalog, including model and product links when supplied.

## Existing infrastructure
No new database table or migration is required: the existing vendors record's `products` JSON field is used. Keep the existing API and Supabase environment configuration as in the main README / WEBSITE_SETUP.txt. Product image and model URLs are URL fields; this version does not add binary file storage or a new upload service.
