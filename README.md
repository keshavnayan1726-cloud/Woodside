# Woodside Habitat — Luxury Bespoke Furniture, Modular Kitchens & Interiors

Full-stack web platform for **Woodside Habitat** (Plot No. 92, IDC Sector 16, MG Road, Gurugram — Founded 2010 by Priyansh Dhawan & Deepali Madhwani).

## Key Features
- **Velvet-Red & Champagne-Gold Editorial UI**: Bespoke design language featuring Fraunces + Jost typography, dual heritage marquees, arched emblem crest, and interactive gold cards.
- **7 Signature Collections**: Modular Kitchens, Modular Wardrobes, Sofas & Living, Beds & Suites, Dining & Center Tables, Chairs/Consoles & Office, and Bespoke Curtains — with live search, finishes selector, quick-view specs modal, and project moodboard shortlist drawer.
- **50,000 Sq. Ft. Factory & 16-Partner Material Lab**: Interactive partner explorer (Hettich, Grass, CenturyPly, Fenix NTM, ICA, Sirca, Action Tesa, Merino, Specta, etc.) and factory-direct comparison matrix.
- **Interactive Space & Budget Estimator**: Dynamic configurator with square-footage slider, board/finish/hardware tiers, curtain package add-on, and 12-month EMI breakdown attached directly to consultation inquiries.
- **Instagram & Reels Atelier (`@woodsideluxurykitchenwardrobe`)**: Live Reel showcase with HD Studio Video Theater and official Instagram Embed toggle.
- **Authenticated Owner Studio CMS**: Protected by scrypt-hashed passcode & HMAC session tokens (`woodside2010` initial client handoff passcode) supporting persistent JPG/PNG/WEBP/MP4 uploads (up to 40 MB), product/project/Reel publishing, owner bio/story updates, and client lead management via SQLite (`node:sqlite`).

## Local Development & Production Start

Requires **Node.js 24+** (`node:sqlite` built-in).

```bash
npm install
npm run typecheck
npm run build
npm start
```

- Production server: `http://localhost:4000`
- Development (Vite + Express proxy): `npm run dev` (`http://localhost:5173` + API `:4000`)

## 24/7 Free Cloud Hosting (GitHub Pages) & Full-Stack Server Options

### 1. Free 24/7 Static Hosting via GitHub Pages (`.github/workflows/deploy-pages.yml`)
Every push to `main` automatically builds and deploys the frontend (with full catalog, Instagram Reels Theater, Space Budget Estimator, Founders story, Reviews, and in-browser Owner Studio preview) at **zero cost ($0 forever)** on **GitHub Pages**.
- In the GitHub repository go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.

### 2. Full-Stack Cloud Hosting (SQLite Database + Multi-Device Server Uploads)
To persist consultation leads and 40 MB Owner Studio photo/video uploads on a shared server disk 24/7:
1. **Render Blueprint**: [`render.yaml`](./render.yaml) provisions a Node 24 Web Service, `/api/health` checks, and a persistent disk at `/var/lib/woodside` (`WOODSIDE_STORAGE_DIR`).
2. **Railway / Fly.io / VPS Docker**: [`Dockerfile`](./Dockerfile) runs `node:24-slim` on `$PORT`. Mount a persistent volume to `/var/lib/woodside` and set `WOODSIDE_STORAGE_DIR=/var/lib/woodside` and a strong `WOODSIDE_SESSION_SECRET`.
