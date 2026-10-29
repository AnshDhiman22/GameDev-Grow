# GameDev Grow — Game Development & 3D Art Studio Website

A modern, high-performance static website for **GameDev Grow**, a specialized game development and 3D art studio providing bespoke 3D modeling, game-ready assets, environment design, and mechanics engineering for indie creators and gaming studios.

Built as a **Purely Static Web Application** using **React 19**, **Vite**, **Tailwind CSS v4**, **Three.js**, and **Lucide Icons**.

---

## 🎮 Live Pages & Features

1. **Home (`/`)**:
   - **Interactive 3D Hero Canvas**: Powered by Three.js with an ambient geometric wireframe core and responsive particle field.
   - **Services Section**: 3D Modeling, Game-Ready Assets, Game Development, and Environment & World Design with direct inquiry routes.
   - **Featured Upcoming Game**: *Darkest Ritual* console showcase with milestone progress and tech specs.
   - **Featured Assets**: 3D production models hub with direct navigation.
   - **Production Process**: 4-step milestone timeline (Discover → Design → Create → Deliver).
   - **Call-to-Action & Footer**: Direct studio email, availability indicator, social links, and smooth navigation.

2. **About (`/about`)**:
   - **Studio Identity & Mission**: Factual, transparent overview of GameDev Grow's creative approach.
   - **Production Workflow**: 5-phase breakdown from grayboxing to engine QA.
   - **Core Values**: Performance-first frametime budgets, bespoke style matching, and indie-friendly collaboration.

3. **Our Games (`/games`)**:
   - **Interactive Platform Showcase**: Darkest Ritual development showcase, status tags, and upcoming release info.
   - **Game Deep-Dive Modals**: Comprehensive synopsis, mechanics breakdowns, target polycounts, and engine specifications.

4. **Assets (`/assets`)**:
   - **Two Dedicated Categories**:
     - `Our Assets`: In-house 3D models and kits coming soon to Unity Asset Store.
     - `Client Assets Made By Us`: Bespoke client commissions showcase coming soon.
   - **Interactive 3D Model Viewer Modal**: Built with Three.js. Supports orbit rotation, zoom, PBR shading, and wireframe toggle.

5. **Tools (`/tools`)**:
   - **Two Primary Options**:
     - `Our Tools`: Custom proprietary tools and Blender plugins (`BeginnerPro`).
     - `Industry Tools We Use`: Categorized directory of industry engines, 3D DCC tools, and texturing suites.

6. **Contact (`/contact`)**:
   - **Project Inquiry Form**: Fully static client-side form with real-time validation, automatic inquiry ID generation, and local submission storage.

---

## 🛠️ Technology Stack

- **Framework**: React 19 (`react`, `react-dom`, `react-router-dom`)
- **Build Tool**: Vite (`vite`)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **3D Graphics**: Three.js (`three`)
- **Icons**: Lucide React (`lucide-react`)
- **Architecture**: 100% Static Frontend (Deployable anywhere: Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3, etc.)

---

## 🚀 Quick Start (Development)

Run the static development server:

```bash
# In project root:
npm run dev

# Or directly in client directory:
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📦 Production Build

```bash
# In project root:
npm run build

# Or directly in client:
cd client
npm run build
```

The compiled, minified static files will be generated in `client/dist/`, ready for any static web host or CDN.

---

## ⚡ Deploy to Vercel

The site is fully pre-configured and optimized for **Vercel** with:
- **SPA Route Rewrites** (resolves `/about`, `/games`, `/assets`, `/tools`, `/contact` without 404s).
- **Fast Edge CDN Caching** for immutable static bundles and assets (`Cache-Control: public, max-age=31536000, immutable`).
- **Code-Splitting & Three.js Chunk Optimization** in Vite.
- **Security Headers** (`X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`).

### Option 1: Deploy with Git & Vercel Dashboard (Recommended)

1. Push this project to your **GitHub** (or GitLab/Bitbucket) repository.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Select your repository.
4. Vercel automatically detects Vite:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build` *(auto-configured via `vercel.json`)*
   - **Output Directory**: `client/dist` *(auto-configured via `vercel.json`)*
5. Click **"Deploy"**. Your site will be live on a global CDN URL in ~30 seconds!

### Option 2: Deploy directly via Vercel CLI

In your terminal from the project root:

```bash
# Install and run Vercel CLI
npx vercel
```

Follow the interactive prompts (press Enter to accept defaults). To deploy to production:

```bash
npx vercel --prod
```
