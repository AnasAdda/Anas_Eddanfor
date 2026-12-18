# Anas Eddanfor

Personal CV and portfolio website of Anas Mokhtar Eddanfor, Control & Automation Engineer, Data Center Engineer and graphic designer.

Built with React and Vite, set in Thmanyah Sans.

## Run locally

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Edit content

All text (experience, skills, certificates and so on) lives in `src/data.js`. The photo, CV PDF and logo are in `public/assets/`.

## Publish

`.github/workflows/deploy.yml` builds the site and deploys it to GitHub Pages on every push to `main`. One-time setup: **Settings → Pages → Source: GitHub Actions**.

## Backend (Supabase)

Certificates are listed in `src/certificates.json` and their files ship with the site in `public/assets/certificates/` (thumbnails in `thumbs/<slug>.jpg`, about 800px wide). To add one, put the file and thumbnail there and add a row with `file_path` `assets/certificates/<file>`. The site also reads the public read-only `certificates` table in Supabase and merges in any bundled rows the database lacks, so the list works even when Supabase is asleep.


The contact form saves messages to the `contact_messages` table in the Supabase project `Anas_Eddanfor`. Visitors can only insert; reading happens in the Supabase dashboard (**Table Editor → contact_messages**). The schema is in `supabase/migrations/`.

The client lives in `src/lib/supabase.js`. The project URL and publishable key are built in and can be overridden with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` in a local `.env`.

## Security

- **Database:** row level security on every table. Visitors can only insert contact messages (name, email, message); they can't read, edit or delete anything.
- **Spam protection:** a database trigger allows at most 3 messages per visitor per 10 minutes and 50 per hour overall. Visitor IPs are stored only as SHA-256 hashes.
- **Site:** the production build ships a Content Security Policy that only allows the site's own scripts, styles, fonts and images, and network calls to this Supabase project.
- The Supabase publishable key in `src/lib/supabase.js` is public by design. Never put the `service_role` or secret key in this repo.
