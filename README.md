# EMERGIO Education Website

A React + TypeScript + Vite public website starter for EMERGIO Education.

## Included
- Responsive homepage and navigation
- About page
- Programmes overview
- School Tuition, Language Mastery and STEMVision detail pages
- Contact page with enquiry and demo request forms
- WhatsApp, email and Instagram links
- Supabase integration hooks
- Supabase SQL schema with Row Level Security
- Privacy and terms starter pages

## 1. Requirements
- Node.js 20 or newer
- npm
- A Supabase project (needed to activate online forms)

## 2. Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, copy the environment file with:

```powershell
Copy-Item .env.example .env
```

Then edit `.env` with your Supabase project URL and publishable/anon key.

## 3. Configure Supabase
1. Create a Supabase project.
2. Open SQL Editor.
3. Run `supabase/migrations/001_initial_schema.sql`.
4. Copy the project URL and publishable (or legacy anon) key.
5. Put them in `.env`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLISHABLE_OR_ANON_KEY
```

6. Restart the Vite development server.

The forms submit to `enquiries` and `demo_bookings`. The database intentionally does not allow public reads of these tables.

## 4. Build for production

```bash
npm run build
npm run preview
```

Deploy the project to Vercel and configure the same environment variables in Vercel project settings.

## 5. Before launch
- Replace the temporary text-based logo with the official EMERGIO logo asset.
- Replace stock photography with approved academy images.
- Confirm the academy's official mission and vision.
- Confirm curricula and countries served.
- Confirm which grades have each subject available.
- Confirm demo class terms and whether demos are free.
- Confirm all contact numbers. The current primary number is +91 79070 32058.
- Add CAPTCHA / server-side rate limiting (preferably via Supabase Edge Function).
- Have the academy approve privacy and terms pages.
- Add a custom domain, sitemap and final metadata.
- Test forms in the production deployment.

## Important security note
Never place the Supabase service-role key in the frontend. Only the publishable/anon key belongs in `VITE_` variables. Public form inserts are protected by RLS, but a production launch should add CAPTCHA and server-side rate limiting to reduce spam.
