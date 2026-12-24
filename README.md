# Glam Studio by Sushmita

Single-page React and TypeScript portfolio built with Vite, Tailwind CSS, Lucide and locally hosted fonts. WhatsApp opens a draft for the visitor to review and send. The site has no database, booking calendar or automatic confirmations.

## Local setup

Use Node 24. Run `npm ci`, then `npm run dev`. Run `npm run build` to type-check and generate dist. Use `npm run preview` to check the production build.

## Portfolio checks

Run `npm run test:portfolio` with Node 24 before publishing changes to gallery data or assets. This dependency-free test checks photo IDs, populated categories, the hero positions, alt text, both responsive image filenames, and the favicon, preview image and résumé. It checks file presence and nonzero size, not the image dimensions, PDF contents or rendered UI. Run the production build and manual mobile/desktop checks as well.

## Hosting

Connect the repository root to Vercel as a Vite project with main as the production branch. The production domain comes from VERCEL_PROJECT_PRODUCTION_URL. Override SITE_URL with the full public HTTPS address including any base path when changing domains. Rebuild after a change so the canonical link, social image, robots and sitemap agree.

In GitHub Settings → Pages select GitHub Actions as the source. The Pages workflow builds on main pushes and can also be run manually. If renaming the repo, update SITE_URL in .github/workflows/pages.yml. Preview the Pages build with `SITE_URL=https://akshatsingh-cs.github.io/Glam-Studio-Web/ npm run build` and serve dist under that path. In-page section links require no rewrite rules.

## Updating the portfolio

Edit src/work.ts for categories, captions and service descriptions. Gallery entries contain an image number, category index and descriptive alt text. The first, fourth and seventh entries supply the hero slides. Supply both photo sizes in public/photos, using the existing numbering and width suffixes. Set the source width in Photo in src/main.tsx when adding a new size. Use only approved work and retain natural skin tones. Replace public/share.jpg for link previews. Replace the PDF under its existing filename for résumé updates.

Contact links, professional history and the enquiry form are in src/main.tsx. Update metadata in index.html alongside contact changes. Test at phone and desktop widths, check image navigation and keyboard focus, verify the résumé and review the WhatsApp draft without sending. Photographs and résumé belong to their respective rights holders.
