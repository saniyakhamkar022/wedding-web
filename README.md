# SHARVIL & SAYLI — Royal Maharashtrian Engagement Website

A luxurious, culturally authentic, responsive engagement invitation website (`साखरपुडा सोहळा`) built with **React + Vite + Tailwind CSS + Framer Motion + Supabase + Recharts**.

---

## Key Features

- **Interactive Royal Invitation Pocket Opening** — Full-screen maroon & antique-gold envelope with pulsing `S&S` golden wax seal, 3D opening flap, sliding Peshwai ivory invitation card, Skip Intro button, and user-initiated ambient classical-inspired background music (Web Audio API).
- **Royal Hero & Smooth Navigation** — Responsive desktop/mobile navbar, festive mango-leaf & marigold toran, glowing brass samai ornament, Marathi calligraphy (`शार्विल & सायली`), and temporary Sahyadri fort couple portrait.
- **Live Real-Time IST Countdown** — Anchored strictly to `2026-12-27T16:00:00+05:30` (`Asia/Kolkata` / IST), updating every second with animated transitions and a celebration message when it reaches zero.
- **Our Story & Engagement Ceremony Split** — Tilted polaroid photo frames alongside a forest-green ceremony showcase with temple pavilion line art, event cards, and dynamic Google Maps directions (currently labeled as approximate **Andheri, Mumbai** location until the exact address is entered).
- **Marathi Traditions (`मराठमोळा साज`)** — Interactive cultural cards with detail modals for Haldi Ceremony, Mangala Snan, Sakharpuda, Traditional Attire, and Marathi Wedding Customs.
- **Memories Photo Gallery (`आठवणींचा खजिना`)** — Filterable polaroid-style grid with hover animations and click-to-expand keyboard-navigable lightbox.
- **Supabase RSVP Form** — Validates fields, prevents duplicate submissions per mobile number (both client UX guard and Postgres unique index), saves securely via Row Level Security (RLS), and displays rich success/error feedback.
- **Secure Admin Dashboard (`/admin`)** — Protected by Supabase Auth + `public.admin_users` allow-list RLS. Includes KPI summary cards, attendance pie/bar charts, search & status filter, detail modal, delete confirmation, and **CSV (UTF-8 BOM)** & **Excel (.xlsx)** export.

---

## 1. Local Installation

```bash
npm install
cp .env.example .env
npm run dev
```

*(On Windows PowerShell if script execution is restricted, use `npm.cmd install` and `npm.cmd run dev`.)*

Open [http://localhost:5173](http://localhost:5173) for the invitation site, and [http://localhost:5173/admin](http://localhost:5173/admin) for the Admin Portal.

---

## 2. Supabase Setup (Database + Auth + Storage)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** in your Supabase Dashboard and run the full contents of [`supabase/schema.sql`](./supabase/schema.sql).
   - Creates `public.engagement_rsvps` with strict validation CHECK constraints and a normalized unique mobile index.
   - Creates `public.admin_users` and `public.is_admin()` helper function.
   - Enables **Row Level Security (RLS)**:
     - Public visitors can **INSERT** valid RSVPs only (cannot read the guest list).
     - Only explicitly listed admins can **SELECT**, **UPDATE**, or **DELETE** RSVPs.
   - Creates an optional public-read, admin-write Storage bucket named `engagement-photos`.
3. Copy your **Project URL** and **anon public key** from **Settings → API** into `.env`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_PUBLIC_ANON_KEY
```

> **Security:** NEVER place your Supabase `service_role` secret key in `.env` or frontend code.

4. Create your Admin Account:
   - Go to **Authentication → Users → Add user** in Supabase.
   - Create an admin email and strong password.
   - Copy the newly created user's UUID and run in SQL Editor:

```sql
INSERT INTO public.admin_users (user_id, email, full_name)
VALUES ('PASTE-AUTH-USER-UUID-HERE', 'admin@example.com', 'Sharvil & Sayli Admin');
```

---

## 3. Customizing Event Details, Venue Address & Photos

All editable content lives in one centralized file: **`src/config/eventConfig.js`**.

### Updating the Exact Venue Address & Google Maps Link
Edit the `venue` block in `src/config/eventConfig.js` (or set `VITE_VENUE_NAME`, `VITE_VENUE_ADDRESS`, `VITE_GOOGLE_MAPS_URL` in `.env` / Vercel):

```js
venue: {
  areaLabel: 'Andheri, Mumbai, Maharashtra, India',
  venueName: 'Your Confirmed Venue Name',
  exactStreetAddress: 'Full Street Address, Andheri West, Mumbai 400053',
  customGoogleMapsUrl: '', // optional direct Google Maps share link
}
```

Once `venueName` or `exactStreetAddress` is filled in, the button automatically changes from **View Location on Google Maps** (approximate area) to **Get Directions on Google Maps** pointing straight to your venue!

### Replacing Temporary Photographs with Real Couple Photos
All current temporary photographs live in **`public/images/temporary/`**:
- `hero-couple.jpg`
- `story-sunset.jpg`
- `story-hands.jpg`
- `tradition-mangalasnan.jpg`
- `gallery-rangoli.jpg`
- `gallery-lights.jpg`

To swap in real photographs of Sharvil & Sayli:
1. Either overwrite those files inside `public/images/temporary/` (keeping the same filenames), **or**
2. Upload your real photos to the Supabase Storage `engagement-photos` bucket (or `public/images/couple/`) and paste the URLs into `src/config/eventConfig.js`.

### Adding Social Links
In `src/config/eventConfig.js`, update `footer.social.instagram` and `footer.social.whatsapp`. Icons appear automatically in the footer once links are added.

---

## 4. Production Build & Vercel Deployment

1. Push this project to a GitHub repository.
2. Import the repository into [vercel.com](https://vercel.com).
3. Framework preset: **Vite** (Build Command: `npm run build`, Output Directory: `dist`).
4. Add environment variables in Vercel Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - *(Optional)* `VITE_VENUE_NAME`, `VITE_VENUE_ADDRESS`, `VITE_GOOGLE_MAPS_URL`
5. Deploy! `vercel.json` already includes SPA rewrite rules so `/admin` works seamlessly on refresh.

---

## Project Structure

```text
├── public/images/temporary/    # Swappable temporary engagement photos
├── supabase/schema.sql         # PostgreSQL table, RLS policies, admin & storage SQL
├── src/
│   ├── config/eventConfig.js   # Single config file for event, venue, story, gallery
│   ├── lib/supabaseClient.js   # Safe Supabase client & error formatter
│   ├── utils/
│   │   ├── countdown.js        # Exact IST (Asia/Kolkata) countdown math
│   │   └── ambientMusic.js     # Web Audio API classical ambient music
│   ├── components/
│   │   ├── RoyalOrnaments.jsx  # Bespoke Maharashtrian SVG illustrations
│   │   ├── InvitationPocket.jsx# Interactive opening envelope experience
│   │   ├── Navbar.jsx          # Responsive sticky nav + mobile drawer
│   │   ├── HeroSection.jsx     # Peshwai hero with couple photo & toran
│   │   ├── CountdownSection.jsx# Real-time IST countdown cards
│   │   ├── StoryAndCeremonySection.jsx # Split Our Story + Sakharpuda Ceremony
│   │   ├── TraditionsSection.jsx       # Marathi Traditions cards + detail modal
│   │   ├── GallerySection.jsx  # Filterable gallery + keyboard lightbox
│   │   ├── RsvpSection.jsx     # Validated Supabase RSVP form
│   │   └── Footer.jsx          # Royal footer + Admin portal link
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── AdminDashboard.jsx  # Protected RSVP admin dashboard + charts + export
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── vercel.json
└── package.json
```
