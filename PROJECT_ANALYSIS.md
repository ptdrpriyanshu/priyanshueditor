# Priyanshu Editor — Complete Project Description & Technical Handoff

**Project Name:** `priyanshueditor`  
**Owner:** Priyanshu Patidar (Video Editor & Cinematographer)  
**Workspace Path:** `/Users/priyanshu/priyanshueditor`  
**Last Updated:** December 8, 2026  
**Current Stage:** Full-Stack Production-Ready Portfolio + Folder-Wise Studio CMS (React 19 + Vite + Express 5 + MongoDB/JSON Persistence)

---

## 1. Project Overview
`priyanshueditor` is a dark-themed, mobile-first cinematic video editing portfolio website paired with a private, full-screen Admin Studio CMS.

### Dual Purpose
1. **Public Client Portfolio (`/`):**
   - Built for prospective clients (brands, creators, wedding/event clients, business owners) primarily visiting on mobile phones.
   - Showcases **9:16 vertical reels** and **16:9 widescreen films** in clean, aspect-aware grids with zero text clutter over the videos.
   - Features inline in-place video playback with timeline scrubbing, live seconds timer, mute toggle, direct video download, and an edge-to-edge fullscreen modal player.
   - Includes a **Dual iPhone Instagram Showcase** (`@ptdr_priyanshu` and `@waah_shyampur`) with 3 clickable reel slots inside each phone and direct profile links.
   - Includes **Services**, **Skills (single-row)**, **Tools & Technologies (CapCut, Premiere Pro, Canva, ElevenLabs, Google Flow, Claude)**, **Client Reviews (with "See More" & public submission)**, and **Direct WhatsApp (`+91 8815507807`) + Email Contact**.

2. **Private Admin Studio CMS (`/admin/*`):**
   - Protected by JWT HttpOnly cookie authentication (`ptdr_priyanshu`).
   - **Full-Screen Layout** with **Zoom Controls (`80%`–`125%`)**.
   - **Folder-Wise Video Management:** Create, rename, and delete folders; view video counts per folder; move videos between folders.
   - **Batch Multi-Video Upload:** Select multiple videos at once, auto-detect `9:16` vs `16:9` aspect ratio & duration, preserve original filenames, scrub each video's timeline to capture a frame as its thumbnail, and publish or save as Draft.
   - **Context Menu:** Right-click (desktop) or 3-dot / long-press (mobile) to Preview, Rename, Move Folder, Move to Draft / Restore, Edit, or Delete.
   - **Draft System:** Move published videos to Draft (hidden from public site, preserved in dashboard) and restore anytime.
   - **Phone 3-Video Slots & Review Moderation:** Manually pick which 3 videos appear inside `@ptdr_priyanshu` and `@waah_shyampur` phone mockups, and delete spam reviews.

---

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React `^19.3.1`, React Router DOM, Vite `^8.3.5`, Tailwind CSS `^3.4.19`, Framer Motion `^14.6.0`, Lucide React `^1.61.0` |
| **Backend** | Node.js (ES Modules), Express `^5.3.0`, Multer `^2.5.0` (250MB limit), Cookie-Parser, CORS, Dotenv |
| **Database & Persistence** | MongoDB Atlas via Mongoose `^9.11.4` **with automatic local JSON persistence** (`server/data/projects.json`, `folders.json`, `reviews.json`, `showcase.json`) when `MONGODB_URI` is not set |
| **Media Storage** | Cloudinary SDK `^2.11.0` **with automatic local disk storage fallback** (`public/videos/`, `public/images/portfolio/`) when Cloudinary keys are not set |
| **Auth & Security** | `bcryptjs` (12 rounds), `jsonwebtoken` (7-day HttpOnly cookie), IP-based login rate limiter (`5 attempts / 15 min`) |

---

## 3. Complete Folder & File Structure

```text
priyanshueditor/
├── index.html                        # HTML entry (Google Fonts: Outfit + Plus Jakarta Sans)
├── package.json                      # Scripts: dev, build, preview, server, init-admin, import-videos
├── vite.config.js                    # Port 3000 + /api proxy -> http://127.0.0.1:5001 (300s timeout)
├── tailwind.config.js                # Dark theme tokens (#0B0B12, #111827, #8B5CF6, #38BDF8)
├── .env / .env.example               # PORT=5001, JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD_HASH, etc.
├── public/
│   ├── images/
│   │   ├── profile.jpg               # Priyanshu's profile portrait
│   │   └── portfolio/                # Locally uploaded/imported thumbnail images
│   └── videos/                       # Locally uploaded/imported video files (.mp4, .mov, .webm)
├── server/
│   ├── index.js                      # Express app, static /videos & /images serving, route mounting
│   ├── initAdmin.js                  # Interactive CLI to generate bcrypt admin credentials
│   ├── importVideos.js               # CLI bulk folder importer (`npm run import-videos <folder>`)
│   ├── config/
│   │   ├── categories.js             # Default 15 portfolio categories
│   │   ├── cloudinary.js             # Cloudinary SDK config & status check
│   │   └── db.js                     # MongoDB Atlas connector with fallback status
│   ├── data/                         # Persistent JSON stores (auto-created/updated)
│   │   ├── projects.json             # All video projects (published & drafts)
│   │   ├── folders.json              # Custom & default folders list
│   │   ├── reviews.json              # Client & creator reviews
│   │   └── showcase.json             # Selected 3 video IDs per Instagram phone mockup
│   ├── middleware/
│   │   ├── auth.js                   # requireAuth (verifies admin_token HttpOnly cookie)
│   │   ├── rateLimiter.js            # Brute-force protection on /api/auth/login
│   │   └── upload.js                 # Multer memoryStorage (250MB max, video & image mime filter)
│   ├── models/
│   │   ├── Project.js                # Mongoose schema (title, originalFilename, folder, primaryCategory, status, etc.)
│   │   └── User.js                   # Mongoose admin user schema
│   ├── routes/
│   │   ├── authRoutes.js             # POST /login, POST /logout, GET /me
│   │   ├── publicRoutes.js           # GET /api/projects, GET /api/projects/showcase, GET /api/projects/:id
│   │   ├── adminRoutes.js            # Protected CRUD, upload-media, folders CRUD, rename, move, publish, showcase
│   │   └── reviewRoutes.js           # GET /api/reviews, POST /api/reviews, DELETE /api/reviews/:id
│   └── services/
│       ├── cloudinaryService.js      # Cloudinary buffer stream upload & delete
│       ├── folderStore.js            # JSON persistence for folders
│       ├── projectFallback.js        # JSON persistence for projects
│       ├── reviewFallback.js         # JSON persistence for reviews
│       └── showcaseStore.js          # JSON persistence for phone 3-slot selections
└── src/
    ├── main.jsx                      # React root
    ├── App.jsx                       # BrowserRouter + AuthProvider + Public & Protected Admin routes
    ├── index.css                     # Tailwind + custom scrollbar + .no-scrollbar utility
    ├── config/
    │   └── siteConfig.js             # Branding, bio, services, skills, WhatsApp (918815507807), social URLs
    ├── context/
    │   └── AuthContext.jsx           # Session state, safe JSON login(), logout(), checkSession()
    ├── data/
    │   └── projects.js               # Static category definitions & fallback seed data
    ├── admin/
    │   ├── AdminLayout.jsx           # Full-screen admin header, zoom controls (80%-125%), navigation
    │   ├── AdminLogin.jsx            # Admin login page
    │   ├── AdminDashboard.jsx        # Folder sidebar, video grid, right-click/3-dot context menu, drafts, phone slots, reviews
    │   └── VideoForm.jsx             # Multi-video batch upload, timeline frame-capture thumbnail, auto aspect-ratio, edit mode
    ├── components/
    │   ├── Navbar.jsx                # Floating glassmorphic navbar + Admin button + mobile drawer
    │   ├── Footer.jsx                # Site footer & social links
    │   ├── ReelCard.jsx              # Clean 9:16 / 16:9 inline video card (no text clutter, scrubber, seconds, download)
    │   ├── VideoModal.jsx            # Edge-to-edge fullscreen video player modal with scrubber, timer & download
    │   └── SocialIcons.jsx           # Instagram, YouTube, LinkedIn SVGs
    └── sections/
        ├── Hero.jsx                  # Hero headline, portrait, CTAs
        ├── InstagramShowcase.jsx     # Dual iPhone mockups (@ptdr_priyanshu & @waah_shyampur) with 3 clickable reels each
        ├── About.jsx                 # Biography & 4-step workflow
        ├── Services.jsx              # 5 production services (single horizontal row on desktop)
        ├── Portfolio.jsx             # Swipeable category tabs (auto-plays first reel on click), separated 9:16 & 16:9 grids
        ├── Skills.jsx                # 6 core skills (single straight horizontal row) + software badges
        ├── TechStack.jsx             # 6 tools with custom SVG logos (CapCut, Premiere Pro, Canva, ElevenLabs, Google Flow, Claude)
        ├── Testimonials.jsx          # Dynamic client reviews (shows 3 initially + "See More Reviews" + "+ Add Client Review" form)
        └── Contact.jsx               # Direct WhatsApp (8815507807), direct email, and validated inquiry form
```

---

## 4. Routing & Navigation Map

| Route | Component | Access |
|---|---|---|
| `/` | `PortfolioHome` (all public sections) | Public |
| `/admin/login` | `AdminLogin` | Public (redirects to dashboard if logged in) |
| `/admin` | Redirects to `/admin/dashboard` | Protected |
| `/admin/dashboard` | `AdminDashboard` (Folders, Videos, Drafts, Phone Slots, Reviews) | Protected (`requireAuth`) |
| `/admin/videos/new` | `VideoForm` (Multi-video batch upload + timeline thumbnail capture) | Protected (`requireAuth`) |
| `/admin/videos/edit/:id` | `VideoForm` (`editId` mode) | Protected (`requireAuth`) |

---

## 5. Complete Backend API Reference

### Authentication (`/api/auth`)
- `POST /api/auth/login` — Rate-limited (5 attempts/15 min). Verifies against MongoDB `User` or `.env` `ADMIN_USERNAME` + `ADMIN_PASSWORD_HASH`. Sets `admin_token` HttpOnly cookie (7 days).
- `POST /api/auth/logout` — Clears `admin_token` cookie.
- `GET /api/auth/me` — Protected session check.

### Public Portfolio (`/api/projects` & `/api/reviews`)
- `GET /api/projects` — Returns **published** projects only (drafts are never exposed). Supports `?category=` and `?featured=true`.
- `GET /api/projects/showcase` — Returns the 3 selected videos for `@ptdr_priyanshu` and 3 for `@waah_shyampur` (auto-fills from latest published videos if slots are unassigned).
- `GET /api/projects/:id` — Returns single published project.
- `GET /api/reviews` — Returns all client/creator reviews.
- `POST /api/reviews` — Public endpoint to submit a new client review (`clientName`, `role`, `projectType`, `rating`, `quote`).

### Admin Studio (`/api/admin/*` — All require `admin_token` cookie)
- `GET /api/admin/stats` — Counts for total, published, and draft projects.
- `GET /api/admin/projects` — Lists all projects (published + drafts) with `category`, `status`, `search` filters.
- `GET /api/admin/projects/:id` — Single project for editing.
- `POST /api/admin/upload-media` — Accepts `multipart/form-data` (`video`, `thumbnail`, up to 250MB). Uploads to Cloudinary if configured, otherwise saves directly to `public/videos/` and `public/images/portfolio/` and returns `originalFilename`.
- `POST /api/admin/projects` — Creates a project (preserving `originalFilename`, `folder`, `primaryCategory`, `aspectRatio`, `status`).
- `PUT /api/admin/projects/:id` — Updates full project details.
- `PATCH /api/admin/projects/:id/publish` — Fast toggle `{ status: 'published' | 'draft' }`.
- `PATCH /api/admin/projects/:id/rename` — Quick rename `{ title }`.
- `PATCH /api/admin/projects/:id/move` — Move video to `{ folder }` (updates `folder` and `primaryCategory`).
- `DELETE /api/admin/projects/:id` — Permanently deletes project (and Cloudinary assets if any).
- `GET /api/admin/folders` — Returns all folders with `{ name, count, publishedCount, draftCount }`.
- `POST /api/admin/folders` — Creates a new custom folder (`{ name }`).
- `PUT /api/admin/folders/:name` — Renames folder and updates all videos inside it.
- `DELETE /api/admin/folders/:name` — Deletes folder and safely moves its videos to `"Cinematic Reels"`.
- `GET /api/admin/showcase` & `PUT /api/admin/showcase` — Reads/updates the 3 video slots for each Instagram phone mockup.
- `DELETE /api/reviews/:id` — Deletes a client review.

---

## 6. How to Run Locally

### Terminal 1 — Backend API (Port `5001`)
```bash
cd /Users/priyanshu/priyanshueditor
npm run server
```

### Terminal 2 — Frontend Dev Server (Port `3000`)
```bash
cd /Users/priyanshu/priyanshueditor
npm run dev
```

### Useful CLI Commands
- **Bulk Import a Folder of Videos:**
  ```bash
  npm run import-videos "/path/to/your/folder"
  ```
- **Create / Reset Admin Password:**
  ```bash
  npm run init-admin
  ```
- **Production Build:**
  ```bash
  npm run build
  ```

### Local URLs
- **Public Portfolio:** `http://localhost:3000`
- **Admin Login:** `http://localhost:3000/admin/login`
- **Admin Dashboard:** `http://localhost:3000/admin/dashboard`
- **Batch Upload:** `http://localhost:3000/admin/videos/new`

---

## 7. Deployment Notes for Future Development (For ChatGPT)
1. **Cloud Persistence for Production:** Locally, the app runs seamlessly with JSON files (`server/data/*.json`) and local disk media (`public/videos/`). Before deploying to production (e.g. Render, Railway, VPS, or Vercel), populate `MONGODB_URI` and `CLOUDINARY_*` credentials in `.env` so database records and large video files persist across ephemeral container restarts.
2. **Bundle Optimization:** `npm run build` currently outputs a ~853 kB single JS chunk (`dist/assets/*.js`). Adding `React.lazy()` for `/admin/*` routes and Rollup `manualChunks` in `vite.config.js` will reduce initial public page load size.
3. **Security Hardening:** In `server/index.js`, tighten the `cors` `origin` callback `else` branch before production deployment so only `allowedOrigins` are permitted.
