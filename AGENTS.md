<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Gem catalogue and contact numbers live in src/lib/gems.ts; pages read from it so details change in one place.
- Sitemap URLs derive from required route-level staticData.sitemap decisions; exclude the authenticated subtree and expand public gemstone/service slugs from their complete local catalogues, omitting lastmod without authoritative page timestamps.
- Alternate-angle and jewellery illustrations are mapped in a browser-safe gem-views module; the shared GemGallery crops each triptych consistently so detail pages and gemstone browsing use the same views without implying stock availability.
- Approved real photos, product-linked videos and Rudraksha photos are mapped in browser-safe gem-photos; shared cards and galleries consume the same CDN pointers, keeping source imagery separate from stock and certification claims.
- Shared browser-safe gemstone guidance and physical-property modules supply detail and devotional pages; GemCollection owns the collapsible phone preview so all catalogue entries remain reachable without duplicating selection logic.
- Interactive gemstone selection and banner arrangements stay in small browser-safe site components using the shared catalogue; global CSS owns sequential illumination and reduced-motion behavior.
- Referenced Lovable CDN image pointers must resolve against the verified published Lovable origin when used on external hosts; Vercel does not serve the /__l5e asset endpoint.
- Shared phone tap targets and form sizing belong in the Button component and global styles; mobile navigation and safe-area contact controls stay in SiteLayout so every page receives the same improvements.
- Shared entrance and interaction motion is CSS-only in global styles, gated by reduced-motion and fine-pointer media queries to avoid hiding content or adding touch hover effects.
- ParinaBrand provides the shared personal-brand banner through SiteLayout; home and about use source-photo-derived banners without coupling presentation to paid-service processing.
- Keep the existing public routes and WhatsApp consultation intact; extend the TanStack Start app rather than replacing it.
- Paid-service definitions and deterministic calculations belong in browser-safe library modules; price settings and purchase records live in Cloud, so unconfigured services cannot be sold.
- The services parent renders its catalogue only at /services and an Outlet for detail pages; public purchase presentation reads saved catalogue prices but cannot activate fulfillment.
- Privileged administration uses authenticated server functions with a separate user_roles check; never assign admin from signup metadata or first-signup order.
- Product images and reports use private Storage; public catalogue media must be served only after checking that the associated product is published, because workspace policy blocks public buckets.
- Order, report, and email outcomes are separate persisted states; payment and report processing must remain disabled until their real external prerequisites have been verified.
- Private practitioner reports use studio_reports, separate from paid orders; every operation checks the authenticated admin role and owner so manual consultations never bypass checkout activation rules.
- Report Studio writes reports with the built-in deterministic writer (studio-writer) so no AI credits are consumed; PDFs are private and server-generated; email sharing stays unavailable until owned-domain setup is complete.
- Practitioner PDF layout stays in the server-only PDF helper; local email drafts include no report contents or private storage links and require manual attachment until managed sender setup is complete.
- Integrated practitioner reports use a shared section contract and deterministic optional-input scope; incomplete AI section coverage cannot become ready, and missing chart/card inputs never produce invented readings.
- The Vedic dossier computes sidereal (Lahiri) charts with astronomy-engine in src/lib/vedic.ts and fixed per-planet remedy lists in vedic-dossier.ts; its PDF has its own server-only renderer, so chart numbers are reproducible and never invented.
