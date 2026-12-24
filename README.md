# The cozy fun holiday visual spin-a-yarn game by Subin Khullar 🤔

**Short Name:** Cozy Spin-a-Yarn  
**Creator:** Subin Khullar  
**Version:** 1.0.0  
**Copyright:** ©️ Copyright 2026 Subin Khullar. All rights reserved.

> *“Technology may help us tell stories, but imagination gives them life.”*

---

## Table of Contents

1. [Project Philosophy & Holiday Greetings](#1-project-philosophy--holiday-greetings)
2. [Complete Feature Inventory](#2-complete-feature-inventory)
3. [Compact 8-File Architecture](#3-compact-8-file-architecture)
4. [Technical Architecture Deep Dive](#4-technical-architecture-deep-dive)
5. [Installation & Local Development](#5-installation--local-development)
6. [Progressive Web App (PWA) & Offline Support](#6-progressive-web-app-pwa--offline-support)
7. [Complete User Guide](#7-complete-user-guide)
8. [Visual Design, Themes & Accessibility (WCAG 2.2 AA)](#8-visual-design-themes--accessibility-wcag-22-aa)
9. [Security, Privacy & Child-Safe Design](#9-security-privacy--child-safe-design)
10. [Static Hosting & Production Deployment](#10-static-hosting--production-deployment)
11. [QA Testing & Acceptance Checklist](#11-qa-testing--acceptance-checklist)
12. [Troubleshooting & FAQ](#12-troubleshooting--faq)
13. [Optional AI & Google API Integration Roadmap (15-Point Guide)](#13-optional-ai--google-api-integration-roadmap-15-point-guide)

---

## 1. Project Philosophy & Holiday Greetings

**The cozy fun holiday visual spin-a-yarn game by Subin Khullar 🤔** (**Cozy Spin-a-Yarn**) was created to celebrate imagination, laughter, family togetherness, and the timeless magic of sharing stories across generations.

In a world increasingly shaped by fast screens and automated technology, Cozy Spin-a-Yarn invites children, teenagers, parents, grandparents, and friends to pause by the fireside, dream together, and discover that the most wonderful stories are always the ones we create with each other.

- **Merry Christmas 2026!**
- **Happy New Year 2027!**

**Core Principle:** All storytelling features—500+ original prompts, Story DNA, Magical Story Mixer, Plot Twist Wheel, Family Story Circle, offline story generation, heuristic story analysis, SVG illustrations, browser text-to-speech, IndexedDB storage, and Print-to-PDF storybooks—work **100% offline in the browser with zero mandatory accounts, zero trackers, and zero paid APIs**.

---

## 2. Complete Feature Inventory

### Creative Storytelling & Libraries
- **500+ Original Story Prompts across 25 Genres (20+ unique prompts per category):**
  1. Comedy
  2. Romance
  3. Science Fiction
  4. Thriller
  5. Mystery
  6. Drama
  7. Fantasy
  8. Adventure
  9. Christmas
  10. Winter Holidays
  11. Family
  12. Friendship
  13. Magical Realism
  14. Time Travel
  15. Space Exploration
  16. Detective Stories
  17. Superheroes
  18. Fairy Tales
  19. Historical Fiction
  20. Animal Adventures
  21. School Adventures
  22. Bedtime Stories
  23. Humorous Mysteries
  24. Fantasy Romance
  25. Science Fiction Thriller
- **Prompt Discovery & Customisation:** Single or multi-genre filtering, age-suitability filtering (`All Ages`, `Kids 5–8`, `Tweens 9–12`, `Teens 13+`), keyword search, favourites, random surprise selection, and full custom prompt creation/editing.
- **Offline Rule-Based 10-Beat Narrative Engine:** Generates coherent **Short**, **Medium**, and **Long** stories across Opening, Character Introduction, Setting & World Rules, Inciting Incident, Rising Action, Central Conflict, Turning Point, Climax, Resolution, and Ending.
- **Title Generator (`0–100` Creativity Slider):** Shifts from literal descriptive titles (`0–33`) to evocative thematic titles (`34–66`) to whimsical/intriguing titles (`67–100`), grounded in active characters, objects, worlds, and genres, with Lock/Edit/Regenerate controls.

### Five Signature Interactive Game Features
1. **Magical Story Mixer:** Combine 9 tactile story ingredients (*Main Character, Supporting Character, Story World, Magical/Tech Object, Central Problem, Emotional Tone, Unexpected Event, Story Goal, Resolution Style*) with per-slot Locks, Replace, Shuffle Unlocked, Custom Ingredients, and animated swirl mixing (respecting Reduced Motion).
2. **Story DNA & 17 Visual Sliders (`0–100`):** Visual colour-coded genome bars, genre badges, cast cards, plot descriptors, per-slider locks, Remix DNA, Copy DNA, Reset, Randomise Unlocked, and reusable IndexedDB DNA Presets.
3. **Plot Twist Wheel:** Pure HTML/CSS/SVG spinning wheel with 24 built-in family-friendly plot twists plus custom twists, smooth rotational physics, Reduced Motion instant-pick fallback, Lock Twist, and direct injection into the story's turning point.
4. **Family Story Circle:** Local pass-and-play collaborative storytelling for 2–10+ players supporting **Guided 5-Round Mode** (*Character → World → Problem → Twist → Resolution*) and **Freeform Mode**, optional turn timer (`Off`, `45s`, `60s`, `90s`, `2m`), **Surprise Challenge Cards**, Pass Turn, Undo Last, full author attribution, compilation, Save, Read Aloud, and PDF export.
5. **My Family Storybook:** Multi-story anthology builder with custom title, dedication page, author credits, cover SVG selector, optional local cover photo (resized locally in browser), chapter ordering (Move Up/Down/Remove), auto-generated Table of Contents, live page preview, and multi-page Print-to-PDF export.

### Analysis, Variations, Media & Persistence
- **User-Written Story Analyser ("Analyse My Story"):** Client-side heuristic NLP engine estimating genres, characters, setting, premise, conflict, plot structure, Story DNA traits (explicitly labelled as *Offline Heuristic Estimates*), and matching SVG artwork—never overwriting user prose.
- **14 Story Variations ("Tweak My Story"):** Make Funnier, More Suspense, Add Mystery, Introduce Magic, Change Ending, Change Setting, Add Character, Simplify Cast, More Dialogue, Less Dialogue, Shorten Story, Expand Story, More Heartwarming, and Switch Perspective—with element locks (*Title, Characters, Setting, Opening, Ending*) and automatic Version History snapshots.
- **20 Curated SVG Illustrations + Procedural SVG Art:** Colour-customisable vector scenes (*Christmas Trees, Winter Cabins, Snowy Landscapes, Castles, Forests, Villages, Robots, Spacecraft, Planets, Dragons, Magical Books, Detectives, Animals, Oceans, Mountains, Cities, Laboratories, Magical Portals, Treasure Chests, Fantasy Creatures*) plus deterministic procedural SVG art and `.svg` download.
- **Browser Text-to-Speech (Read Aloud):** Native Web Speech API with Play, Pause, Resume, Stop, async voice loading, Rate/Pitch/Volume controls, sentence-chunked playback for long stories, and graceful fallback messaging.
- **Local Profiles & Friendly Badges:** Multi-profile switching, parent-managed child profiles, optional non-inferred gender/pronouns, age filtering, local avatar photo resize, and 9 encouraging achievement badges (*Story Explorer, Imagination Wizard, Mystery Maker, Comedy Champion, Family Storyteller, Plot Twist Master, Story DNA Alchemist, Magical Mixer, Storybook Creator*).
- **IndexedDB Persistence (`CozySpinAYarnDB`):** Autosave drafts, version history restore, search/filter/sort Library, full JSON backup Export/Import, and Clear Data controls.

---

## 3. Compact 8-File Architecture

The entire application uses zero frameworks, zero build steps, and exactly **8 files**:

```text
cozy-spin-a-yarn/
├── index.html             # Complete SPA structure, 10 views, modals, print container & footer
├── style.css              # Mobile-first CSS3 tokens, 5 theme/a11y modes, animations & print CSS
├── app.js                 # Complete modular ES6 logic, IndexedDB, generators & UI controllers
├── stories.js             # 500+ original prompts, templates, lexicons, twists & 20 SVG scenes
├── manifest.webmanifest   # PWA install metadata, icons & home-screen shortcuts
├── service-worker.js      # Offline cache shell, versioning & update lifecycle
├── icon.svg               # Primary scalable & maskable cosy holiday storybook icon
└── README.md              # Complete documentation, testing checklist & API integration guide
```

### File Responsibility Matrix

| File | Role | Key Exports / Contents |
| :--- | :--- | :--- |
| `index.html` | Application Shell & Views | Header, responsive nav, views `A–J`, Tutorial & Confirm modals, Toast region, `#print-sheet`, persistent footer |
| `style.css` | Design System & Print | Light/Dark/Christmas/Year-Round/High-Contrast tokens, `320px+` responsive grids, Reduced Motion, `@media print` |
| `stories.js` | Offline Narrative Universe | `window.COZY_DATA` (`GENRES`, `PROMPTS` [500], `MIXER_INGREDIENTS`, `PLOT_TWISTS`, `CIRCLE_CHALLENGES`, `BADGES`, `STRUCTURES`, `NARRATIVE_TEMPLATES`, `SVG_ILLUSTRATIONS` [20], `SVG_PALETTES`) |
| `app.js` | Application Engine | `StorageManager`, `ThemeManager`, `PWAManager`, `Router`, `ProfileManager`, `TutorialEngine`, `PromptManager`, `StoryMixer`, `PlotTwistWheel`, `StoryDNA`, `BlueprintManager`, `StoryEngine`, `StoryAnalyser`, `IllustrationEngine`, `TTSManager`, `StoryVariations`, `EditorManager`, `StoryLibrary`, `StoryCircle`, `StorybookBuilder`, `PDFExporter`, `AIAdapter`, `App` |
| `manifest.webmanifest` | PWA Identity | Official name, `Cozy Spin-a-Yarn` short name, standalone display, `any` + `maskable` icon entries, shortcuts |
| `service-worker.js` | Offline Engine | Pre-caches 7 runtime files under `cozy-spin-a-yarn-v1.0.0`, cleans old caches, navigation offline fallback |
| `icon.svg` | Vector App Icon | Open storybook with golden spinning yarn, stars, and evergreen holly on cranberry/midnight background |
| `README.md` | Documentation | Installation, usage, deployment, QA checklist, security, and 15-point API integration guide |

---

## 4. Technical Architecture Deep Dive

### IndexedDB Database Schema (`CozySpinAYarnDB`, Version `1`)
If IndexedDB is blocked (e.g., strict private browsing environments), `StorageManager` automatically falls back to namespaced `localStorage` keys (`cozy_fallback_*`).

| Object Store | `keyPath` | Indexes | Stored Entities |
| :--- | :--- | :--- | :--- |
| `profiles` | `id` | — | Local user profiles, preferences, optional resized avatar, earned badges |
| `stories` | `id` | `updatedAt`, `profileId` | Saved stories, Circle stories, DNA snapshot, SVG metadata, favourite flag |
| `storyVersions` | `versionId` | `storyId` | Non-destructive snapshots created on saves, tweaks, and regenerations |
| `dnaPresets` | `id` | — | Reusable Story DNA slider & genre presets |
| `customPrompts` | `id` | `category` | User-created and edited story prompts |
| `storybooks` | `id` | `updatedAt` | Compiled multi-chapter Family Storybooks |
| `settings` | `key` | — | App settings, `activeProfileId`, `activeDraft` (autosaved every ~900ms), `favouritePromptIds`, `customIngredients`, `customTwists` |

### Narrative Synthesis & Seeded Randomness
- **PRNG:** Deterministic 32-bit `Mulberry32` generator enables consistent re-runs or fresh variations per seed.
- **10-Beat Pipeline:** Blends active prompt/mixer/blueprint parameters with slider weights (`comedy`, `mystery`, `suspense`, `fantasy`, `scifi`, `romance`, `drama`, `emotionalWarmth`, `action`, `dialogue`, `description`, `pace`, `complexity`, `twistIntensity`, `characterDev`, `storyLength`) and applies perspective transformations (`third-limited`, `first-person`, `third-omniscient`).
- **Continuity & Locking:** Preserves locked titles, opening paragraphs, ending paragraphs, character settings, and world settings across tweaks and regenerations.

### Print-to-PDF Architecture
- Uses browser-native `window.print()` paired with dedicated `@media print` rules and an offscreen `#print-sheet` container.
- Every exported single story, Family Story Circle compilation, and multi-chapter Family Storybook includes clean page breaks (`break-after: page`), protected paragraphs/illustrations (`break-inside: avoid`), crisp vector SVGs, author attribution, and the mandatory notice `©️ Copyright 2026 Subin Khullar. All rights reserved.`.

---

## 5. Installation & Local Development

### Prerequisites
- Any modern web browser (Chrome, Edge, Firefox, Safari on Desktop, iOS, or Android).
- Any simple static HTTP file server for full Service Worker & PWA functionality.

### Why `file://` Has Limitations
Opening `index.html` directly via `file://` works for basic DOM testing and `localStorage`/IndexedDB experimentation in many browsers, **but browsers block Service Worker registration and PWA installation on `file://` URLs**. Always serve the directory over `http://localhost` or `https://` for complete offline testing.

### Start Locally
```bash
cd cozy-spin-a-yarn

# Option 1: Python 3 (built into macOS/Linux & many Windows setups)
python3 -m http.server 8080

# Option 2: Node.js
npx serve . -l 8080

# Option 3: VS Code Live Server extension
# Right-click index.html -> "Open with Live Server"
```

Open **`http://localhost:8080`** in your browser.

---

## 6. Progressive Web App (PWA) & Offline Support

1. **First Load:** When accessed over `http://localhost` or `https://`, `service-worker.js` caches `./`, `./index.html`, `./style.css`, `./app.js`, `./stories.js`, `./manifest.webmanifest`, and `./icon.svg` under cache key `cozy-spin-a-yarn-v1.0.0`.
2. **Offline Status Indicator:** The header pill dynamically switches between `Online` and `Offline Ready` via `navigator.onLine` events.
3. **Installing:**
   - **Desktop Chrome / Edge:** Click **Install App** in the header (or the install icon in the address bar).
   - **Android Chrome:** Tap **Install App** or **Menu → Install app / Add to Home screen**.
   - **iOS Safari:** Tap **Share → Add to Home Screen**.
4. **Updating Cached Assets:** Increment `CACHE_VERSION` in `service-worker.js` (e.g., `v1.0.1`) whenever editing code. On activation, old `cozy-spin-a-yarn-*` caches are automatically purged.

---

## 7. Complete User Guide

### A. Home Screen
- Launch **Start a Story**, **Magical Story Mixer**, **Spin the Plot Twist Wheel**, **Family Story Circle**, **Write My Own Story**, **My Family Storybook**, **Story Library**, or **Interactive Tutorial**.
- Resume unfinished work anytime via **Continue Previous Story**.

### B. Story Studio (`#studio`)
1. **Prompts (500+):** Filter across 25 genres (multi-select supported), pick an Age Filter, search keywords, star favourites (`☆ Fav` / `★ Saved`), click **🎲 Random Prompt**, or open **Create or Edit a Custom Prompt**. Click **Use Prompt** on any card.
2. **Magical Mixer:** Select or shuffle 9 ingredients. Click **🔓 Lock** on favourites, **🔀 Replace** to swap one card, add custom ingredients, and click **✨ Mix Ingredients** or **🪄 Mix & Generate Story**.
3. **Plot Twist Wheel:** Tap **SPIN!** (or **Spin the Plot Twist Wheel**). Click **✅ Accept Twist** to weave it into your story, **🔒 Lock Twist** to keep it fixed, or add your own custom twist.
4. **Story DNA & Sliders:** View the coloured trait bars, genre badges, and cast cards; tweak any of the 17 sliders (`0–100`); lock sliders; **Remix DNA**; **Copy DNA**; or save/load named DNA presets.
5. **Characters & World:** Customise Hero/Ally names, archetypes, traits, relationships, narrative perspective, story world, world rule, plot structure, ending style, length tier (`Short`, `Medium`, `Long`), and Story Title.

### C. Story Editor (`#editor`)
- Edit Title and Story prose freely; live word count and reading-time estimates update automatically.
- Lock **Title**, **Characters**, **Setting**, **Opening**, or **Ending** before regenerating or tweaking.
- Click **🔍 Analyse My Story** to inspect offline heuristic estimates and optionally apply them to Story Studio without losing your prose.
- Use the 14 **Tweak My Story** buttons to experiment safely—every tweak snapshots the previous text in **Version History**.
- Customise **Story Illustration** (20 curated SVG themes, 5 colour palettes, **Auto-Match**, **Procedural Art**, and **Save SVG**).
- Listen via **Read Aloud (TTS)** with voice, speed, pitch, and volume controls.

### D. Story Library (`#library`)
- Search, filter (*All, Favourites, Story Circle, Current Profile*), and sort (*Newest, Oldest, Title A–Z, Longest*).
- Open, Favourite, Duplicate, or Delete stories; apply or delete saved Story DNA presets.
- Export or restore everything cleanly using **Export Backup JSON** and **Import JSON**.

### E. Family Story Circle (`#circle`)
- Add 2–10+ players manually or import local profiles.
- Choose **Guided 5-Round Story Arc** or **Freeform Pass-and-Play**, plus an optional relaxed timer.
- Take turns submitting contributions, drawing **Surprise Challenge Cards**, passing turns, or undoing the last entry.
- Click **✨ Compile Full Story** to review, edit, save, read aloud, or export as PDF with every player credited.

### F. My Family Storybook (`#storybook`)
- Set a Storybook Title, Author Names, Dedication, Cover SVG Illustration, and optional local Cover Photo.
- Add saved stories as chapters, edit chapter titles, and reorder (`↑` / `↓`) or remove chapters.
- Inspect the live **Storybook Print Preview** (Cover Page, Dedication, Table of Contents, Chapters, Illustrations, Credits, and Copyright) and click **🖨️ Export Storybook PDF**.

### G. User Profiles, Help, About & Settings
- Manage local profiles (including parent-managed child profiles and non-punitive achievement badges).
- Access the full guide + 6-step **Interactive Tutorial** in **Help**.
- Celebrate on **About** with **Merry Christmas 2026!** and **Happy New Year 2027!** cards.
- Configure **Light / Dark**, **Christmas / Year-Round**, **High Contrast**, **Reduced Motion**, **Text Size**, **Age Safeguard**, **Default TTS**, **Storage/Backup**, and **Optional AI Adapters** in **Settings**.

---

## 8. Visual Design, Themes & Accessibility (WCAG 2.2 AA)

- **Colour Palette:** Cranberry Red (`#9E1B32`), Evergreen (`#1B4D3E`), Warm Ivory (`#FDF8F0`), Soft Gold (`#D4A843`), Winter Blue (`#DCEAF5` / `#4A7C9B`), Midnight Navy (`#131B2E`), and Cocoa Brown (`#4A3228`).
- **Supported Modes:**
  - Light Mode & Dark Mode
  - Christmas Mode & Year-Round Mode
  - High-Contrast Mode (`[data-contrast="high"]`)
  - Reduced Motion (`[data-motion="reduced"]` + `@media (prefers-reduced-motion: reduce)`)
  - Dynamic Text Scale (`0.9x`, `1.0x`, `1.15x`, `1.3x`)
- **Responsive Design:** Tested cleanly down to `320px` CSS width with collapsible mobile navigation, single-column mobile forms, `>= 44×44px` touch targets, and zero horizontal scrolling.
- **Keyboard & Screen Reader Support:** Skip-to-content link, semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), ARIA `tablist`/`tab`/`dialog`/`status` live regions, Escape-to-close modals, and visible `3px` `:focus-visible` outlines.

---

## 9. Security, Privacy & Child-Safe Design

- **Zero Telemetry / Zero Trackers:** No analytics pixels, third-party fonts, or hidden background beacons.
- **Local-First Storage:** User data never leaves the browser unless the user explicitly exports a JSON/PDF file or enables and consents to an optional external proxy adapter.
- **Input & SVG Sanitisation:**
  - User inputs rendered into DOM via `textContent` or `Utils.escapeHTML()`.
  - SVG markup parsed via `DOMParser` (`image/svg+xml`) and stripped of `<script>`, `on*` event attributes, `href`/`xlink:href`, and `javascript:` URIs before insertion or download.
- **Safe JSON Imports:** Validated for object structure, string IDs, and reasonable file-size limits before writing to IndexedDB.
- **Child Privacy Controls:** Parent-managed child profiles encourage pseudonyms, filter age-appropriate prompts, never infer gender from names or photos, and provide one-click profile or full-data deletion.
- **External AI Safety:** Built-in consent confirmation modal before transmitting story data to any user-configured proxy endpoint; session bearer tokens are held in memory only and never written to disk.

---

## 10. Static Hosting & Production Deployment

Deploy the 8 files directly over HTTPS on any static host:

1. **GitHub Pages:** Commit the `cozy-spin-a-yarn/` contents to your repository branch and enable **Settings → Pages**.
2. **Cloudflare Pages / Netlify / Vercel:** Connect your repo or drag-and-drop the folder with **no build command** and publish directory `.`.
3. **Custom Web Server (Nginx / Apache / Caddy):** Serve `index.html`, ensure `.webmanifest` serves as `application/manifest+json` (or `application/json`) and `.svg` as `image/svg+xml`, and enable HTTPS.

---

## 11. QA Testing & Acceptance Checklist

### Quick Command-Line Sanity Checks (Optional Node.js)
```bash
# 1. Verify stories.js integrity & exact prompt/SVG counts
node -e "
const vm = require('vm'), fs = require('fs');
const sb = { window: {} };
vm.runInNewContext(fs.readFileSync('stories.js', 'utf8'), sb);
const d = sb.window.COZY_DATA;
const counts = d.PROMPTS.reduce((a, p) => (a[p.category] = (a[p.category] || 0) + 1, a), {});
console.log('Genres:', d.GENRES.length, 'Prompts:', d.PROMPTS.length, 'Min/Cat:', Math.min(...Object.values(counts)), 'SVGs:', d.SVG_ILLUSTRATIONS.length);
"

# 2. Verify app.js and service-worker.js JavaScript syntax
node --check app.js && node --check service-worker.js

# 3. Validate manifest.webmanifest JSON
python3 -m json.tool manifest.webmanifest > /dev/null && echo "Manifest JSON valid"
```

### Full 30-Point Acceptance Checklist
- [ ] 1. Responsive layout verified at `320px`, `375px`, `768px`, and `1280px` with zero horizontal scroll.
- [ ] 2. Works smoothly on mobile touchscreens (iOS Safari & Android Chrome) with `>= 44px` controls.
- [ ] 3. Strictly uses the compact 8-file architecture (`index.html`, `style.css`, `app.js`, `stories.js`, `manifest.webmanifest`, `service-worker.js`, `icon.svg`, `README.md`).
- [ ] 4. Contains 500 original, non-repetitive prompts (25 categories × 20 prompts) with age metadata.
- [ ] 5. Supports creating, editing, saving, and favouriting custom prompts.
- [ ] 6. Supports single-genre and multi-genre selection.
- [ ] 7. Generates coherent 10-beat editable stories in Short, Medium, and Long modes.
- [ ] 8. Visual Story DNA renders coloured bars, sliders, genre indicators, cast cards, presets, remix, and copy.
- [ ] 9. Magical Story Mixer combines 9 categories with lock/shuffle/replace/custom/mix animation and influences generated stories.
- [ ] 10. Plot Twist Wheel spins smoothly (with Reduced Motion fallback) and alters the active story when accepted.
- [ ] 11. Family Story Circle supports Guided 5-Round and Freeform pass-and-play with timer, challenges, pass, undo, compile, save, TTS, and PDF.
- [ ] 12. My Family Storybook compiles chapters, dedication, TOC, cover SVG/photo, and preview.
- [ ] 13. "Analyse My Story" infers estimated genres, characters, setting, conflict, illustration, and Story DNA without overwriting user prose.
- [ ] 14. All 14 "Tweak My Story" variations + element locks preserve previous drafts in Version History.
- [ ] 15. Title Generator respects Title Creativity (`0–100`), Lock Title, and story context.
- [ ] 16. 20 SVG illustrations + procedural SVG fallback match stories, change palettes, and download cleanly.
- [ ] 17. Browser Text-to-Speech plays, pauses, resumes, stops, handles async voices, and chunks long stories.
- [ ] 18. Single stories & Circle stories export cleanly via Print-to-PDF with mandatory copyright.
- [ ] 19. Multi-chapter Family Storybooks export cleanly via Print-to-PDF without clipped paragraphs or SVGs.
- [ ] 20. Stories autosave and persist locally via IndexedDB (`localStorage` fallback tested).
- [ ] 21. Version History snapshots and restores earlier drafts accurately.
- [ ] 22. Multiple local profiles (including parent-managed child profiles) switch, edit, delete, and track badges.
- [ ] 23. Full offline functionality verified via Service Worker over `http://localhost` / `https://`.
- [ ] 24. PWA installability verified cleanly in DevTools Application → Manifest & Service Workers.
- [ ] 25. Help page (with Interactive Tutorial) and About page render completely.
- [ ] 26. Both holiday greeting cards (**Merry Christmas 2026!** and **Happy New Year 2027!**) display on About.
- [ ] 27. Exact copyright notice `©️ Copyright 2026 Subin Khullar. All rights reserved.` appears in every footer, About page, and exported PDFs.
- [ ] 28. Optional AI adapter routes safely via user-configured proxy with privacy consent and offline fallback.
- [ ] 29. Complete 15-point API integration guide is documented below.
- [ ] 30. Zero placeholder functions, zero broken DOM IDs, zero console errors.

---

## 12. Troubleshooting & FAQ

- **Why doesn't offline mode or "Install App" work when I double-click `index.html`?**  
  Opening via `file://` disables Service Workers for browser security reasons. Run `python3 -m http.server 8080` (or `npx serve .`) and visit `http://localhost:8080`.
- **Why are no voices listed in Read Aloud?**  
  Operating systems load speech voices asynchronously or may require enabling system TTS voices. Refresh the page or wait a moment; if the browser lacks `speechSynthesis`, the app displays a friendly notice.
- **How do I remove browser URLs and timestamps from exported PDFs?**  
  In your browser's Print / Save as PDF dialog, expand **More settings** and uncheck **Headers and footers**, and check **Background graphics**.
- **How do I move my stories to a new phone or laptop?**  
  Open **Story Library → Export Backup JSON**, transfer the `.json` file to your new device, and click **Import JSON**.
- **What happens if IndexedDB is blocked in private/incognito mode?**  
  `StorageManager` automatically switches to `localStorage` fallback so you can keep writing during your session (export JSON before closing private tabs!).

---

## 13. Optional AI & Google API Integration Roadmap (15-Point Guide)

### Critical Static-Frontend Security Rule
A purely static HTML/CSS/JavaScript frontend **cannot conceal private API keys**—anything embedded in client-side source files or sent directly from browser `fetch()` headers is visible to anyone using Browser DevTools. Always keep private credentials on a **backend server or serverless proxy** (Cloudflare Workers, Netlify Functions, Vercel Functions, AWS Lambda, or Google Cloud Run) and enter only your public proxy URL into **Settings → Serverless Proxy Endpoint URL**.

### Reference Serverless Proxy Template (Cloudflare Worker / Edge Function)
```javascript
// Deploy on Cloudflare Workers / Cloud Run / Netlify Functions — NEVER inside client-side app.js
export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': 'https://your-production-domain.example',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== 'POST') {
      return new Response('Method Not Allowed', { status: 405, headers: corsHeaders });
    }

    try {
      const body = await request.json();
      // Validate input & enforce family-safe system instructions server-side
      // Dispatch to chosen provider using server-side env.GEMINI_API_KEY / env.OPENAI_API_KEY
      // Return unified JSON shape expected by Cozy Spin-a-Yarn's AIAdapter:
      return new Response(JSON.stringify({ title: 'Generated Title', text: 'Generated story prose...' }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: 'Proxy processing failed' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }
};
```

---

### Provider 1: Google Gemini API (Google AI Studio / Gemini Developer API)

1. **Provider Purpose:** Optional AI-assisted story generation, creative continuation, and natural-language Story DNA estimation.
2. **Official Documentation:** [https://ai.google.dev/gemini-api/docs](https://ai.google.dev/gemini-api/docs) (includes Interactions API, REST `generateContent`, rate limits, and pricing docs).
3. **Account Requirements:** Google Account with access to Google AI Studio ([https://aistudio.google.com](https://aistudio.google.com)); a linked Google Cloud Billing account is required to upgrade beyond the Free tier.
4. **API Enablement:** Create/select a project in Google AI Studio or enable the Gemini API (`generativelanguage.googleapis.com`) in Google Cloud Console (*APIs & Services*).
5. **Authentication:** API key passed in the `x-goog-api-key` HTTP header from your serverless proxy.
6. **Credential Configuration:** Store `GEMINI_API_KEY` as a secret environment variable in your serverless host; never place it in `app.js`.
7. **Secure Deployment:** Browser POSTs to your HTTPS proxy → proxy adds family-friendly `system_instruction` + `x-goog-api-key` → calls Gemini API → returns `{ title, text }`.
8. **Request Structure (`generateContent` REST):**
   ```json
   POST https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent
   Headers: { "Content-Type": "application/json", "x-goog-api-key": "<SERVER_ENV_KEY>" }
   {
     "system_instruction": { "parts": [{ "text": "Write a warm, family-friendly story." }] },
     "contents": [{ "parts": [{ "text": "Create a story using..." }] }],
     "generationConfig": { "temperature": 0.8 }
   }
   ```
   *(Google also documents the newer Interactions API via official `@google/genai` SDKs at `ai.google.dev`.)*
9. **Response Structure:** Read `candidates[0].content.parts[0].text` (or `output_text` when using the Interactions SDK).
10. **Error Handling:** Catch `400` (bad payload), `401/403` (invalid/restricted key), `429` (rate limit), and `5xx` errors in your proxy; `AIAdapter` automatically falls back to the Built-In Offline Engine so users never lose flow.
11. **Quotas:** Enforced simultaneously per project across **Requests Per Minute (RPM)**, **Tokens Per Minute (TPM)**, and **Requests Per Day (RPD)** across Free, Tier 1, Tier 2, and Tier 3 tiers. Check live limits in Google AI Studio and [https://ai.google.dev/gemini-api/docs/rate-limits](https://ai.google.dev/gemini-api/docs/rate-limits).
12. **Pricing Considerations:** Provides a Free tier for getting started and Paid pay-as-you-go token pricing (plus Batch API and Context Caching discounts on paid tiers). Check live rates at [https://ai.google.dev/gemini-api/docs/pricing](https://ai.google.dev/gemini-api/docs/pricing).
13. **Privacy Considerations:** Per official Gemini API terms, Free-tier inputs may be used to improve Google products, whereas Paid-tier inputs are **not** used to improve products. Always obtain user consent and omit children's identifying details.
14. **Testing Instructions:** Set **Story Provider Mode** to `Google Gemini (via Secure Serverless Proxy)`, enter your proxy URL, click **Test Adapter**, then generate a short story while inspecting proxy logs.
15. **Troubleshooting:** `429` errors indicate RPM/TPM/RPD throttling—implement exponential backoff or drop back to offline generation; CORS errors indicate missing `Access-Control-Allow-Origin` headers on your proxy.

---

### Provider 2: OpenAI API

1. **Provider Purpose:** Optional AI story drafting, perspective rewriting, and structured JSON Story DNA suggestions.
2. **Official Documentation:** [https://platform.openai.com/docs/api-reference/responses](https://platform.openai.com/docs/api-reference/responses) and [https://platform.openai.com/docs](https://platform.openai.com/docs).
3. **Account Requirements:** OpenAI Platform developer account with an active project and prepaid billing credits.
4. **API Enablement:** Create a Project in the OpenAI Dashboard and confirm access to your chosen text model.
5. **Authentication:** Server-side Bearer token (`Authorization: Bearer <OPENAI_API_KEY>`).
6. **Credential Configuration:** Store `OPENAI_API_KEY` inside serverless environment secrets and configure monthly project spend budgets in the OpenAI Dashboard.
7. **Secure Deployment:** Browser → HTTPS Serverless Proxy → `POST https://api.openai.com/v1/responses` → proxy returns `{ title, text }`.
8. **Request Structure (Responses API):**
   ```json
   POST https://api.openai.com/v1/responses
   Headers: { "Content-Type": "application/json", "Authorization": "Bearer <SERVER_ENV_KEY>" }
   {
     "model": "<chosen-model-id>",
     "instructions": "Write a wholesome, family-friendly story.",
     "input": "Genre: Christmas. Hero: Clara..."
   }
   ```
9. **Response Structure:** Read `output_text` (or extract text items from `output[].content[]` in raw REST JSON).
10. **Error Handling:** Map `401`, `429` (rate limit / quota exhausted), and network failures cleanly so `AIAdapter` falls back to Cozy Spin-a-Yarn's Built-In Offline Engine.
11. **Quotas:** Rate limits (RPM and TPM) scale by OpenAI Usage Tier and model; view exact current limits in your OpenAI Dashboard under **Limits**.
12. **Pricing Considerations:** Metered per million input and output tokens depending on selected model; verify current rates at [https://openai.com/api/pricing/](https://openai.com/api/pricing/).
13. **Privacy Considerations:** Do not transmit children's real names, locations, or photos; review OpenAI API data retention settings in your organization console.
14. **Testing Instructions:** Test the proxy first using `curl` with a sample JSON body, then test from Settings → **Test Adapter**.
15. **Troubleshooting:** `401` indicates an invalid or revoked key; `429 insufficient_quota` means project billing credits must be added.

---

### Provider 3: Google Cloud Text-to-Speech

1. **Provider Purpose:** Optional studio-quality cloud voice narration complementing browser-native Web Speech API.
2. **Official Documentation:** [https://cloud.google.com/text-to-speech/docs](https://cloud.google.com/text-to-speech/docs).
3. **Account Requirements:** Google Cloud Platform (GCP) project with Billing enabled (new GCP customers receive $300 in free trial credits per Google Cloud terms).
4. **API Enablement:** Enable **Cloud Text-to-Speech API** (`texttospeech.googleapis.com`) in Google Cloud Console.
5. **Authentication:** GCP Service Account / Workload Identity using OAuth 2.0 scope `https://www.googleapis.com/auth/cloud-platform`.
6. **Credential Configuration:** Deploy proxy on Cloud Run/Cloud Functions using an attached IAM Service Account rather than shipping static JSON key files.
7. **Secure Deployment:** Browser sends chunked story text to proxy → proxy calls `POST https://texttospeech.googleapis.com/v1/text:synthesize` → returns base64 MP3 audio.
8. **Request Structure:**
   ```json
   POST https://texttospeech.googleapis.com/v1/text:synthesize
   {
     "input": { "text": "Once upon a snowy evening..." },
     "voice": { "languageCode": "en-US", "name": "en-US-Neural2-F" },
     "audioConfig": { "audioEncoding": "MP3", "speakingRate": 1.0 }
   }
   ```
9. **Response Structure:** `{ "audioContent": "<base64-mp3-string>" }`.
10. **Error Handling:** Split stories exceeding per-request byte limits (5,000 bytes) into paragraphs; fall back to `window.speechSynthesis` whenever offline or rate-limited.
11. **Quotas:** Enforced per minute and per character; view exact quotas in Cloud Console (*IAM & Admin → Quotas*) and [https://cloud.google.com/text-to-speech/quotas](https://cloud.google.com/text-to-speech/quotas).
12. **Pricing Considerations:** Includes monthly free character allowances across voice families, then bills per character / million characters by voice tier (Standard, WaveNet, Neural2, Studio, Chirp); see [https://cloud.google.com/text-to-speech/pricing](https://cloud.google.com/text-to-speech/pricing).
13. **Privacy Considerations:** Google Cloud does not use customer API payloads to train general models; still ask user consent before sending private stories externally.
14. **Testing Instructions:** Verify voice availability via `GET /v1/voices`, test a short sentence in Cloud Console APIs Explorer, then test proxy playback.
15. **Troubleshooting:** `403 PERMISSION_DENIED` means the API is not enabled on the active project or the service account lacks permissions.

---

### Provider 4: Google Cloud Translation (v3)

1. **Provider Purpose:** Optional translation of stories and Family Storybooks across 180+ languages.
2. **Official Documentation:** [https://cloud.google.com/translate/docs](https://cloud.google.com/translate/docs).
3. **Account Requirements:** Google Cloud project with Billing enabled.
4. **API Enablement:** Enable **Cloud Translation API** (`translate.googleapis.com`) in Google Cloud Console.
5. **Authentication:** Service Account OAuth 2.0 (`https://www.googleapis.com/auth/cloud-translation`).
6. **Credential Configuration:** Managed server-side inside your serverless proxy via GCP IAM/Service Account.
7. **Secure Deployment:** Browser submits paragraph array to proxy → proxy calls `POST https://translate.googleapis.com/v3/projects/{project-id}/locations/global:translateText`.
8. **Request Structure:**
   ```json
   {
     "sourceLanguageCode": "en",
     "targetLanguageCode": "hi",
     "contents": ["Snowflakes drifted past the window..."]
   }
   ```
9. **Response Structure:** `{ "translations": [{ "translatedText": "..." }] }`.
10. **Error Handling:** Batch paragraphs cleanly to respect per-request codepoint caps; preserve original story text if translation fails.
11. **Quotas:** Character-per-minute and request-per-minute quotas apply per project; inspect live values at [https://cloud.google.com/translate/quotas](https://cloud.google.com/translate/quotas).
12. **Pricing Considerations:** Google Cloud documents the first 500,000 characters per month (Basic and Advanced NMT combined) as free, with tiered per-character billing thereafter; verify current pricing at [https://cloud.google.com/translate/pricing](https://cloud.google.com/translate/pricing).
13. **Privacy Considerations:** Confirm user consent before sending original stories off-device.
14. **Testing Instructions:** Test single-sentence translation via `curl` against your proxy before translating full multi-chapter storybooks.
15. **Troubleshooting:** Ensure `{parent}` matches `projects/YOUR_PROJECT_ID/locations/global` for v3 REST calls.

---

### Provider 5: Google Identity Services & Google Drive API (v3)

1. **Provider Purpose:** Optional user sign-in and personal backup of JSON exports or PDF storybooks into the user's own Google Drive.
2. **Official Documentation:**  
   - Google Identity Services OAuth 2.0 Web Guide: [https://developers.google.com/identity/oauth2/web/guides/overview](https://developers.google.com/identity/oauth2/web/guides/overview)  
   - Drive API v3 `files.create`: [https://developers.google.com/drive/api/reference/rest/v3/files/create](https://developers.google.com/drive/api/reference/rest/v3/files/create)
3. **Account Requirements:** Google Cloud project with an **OAuth Consent Screen** configured.
4. **API Enablement:** Enable **Google Drive API** (`drive.googleapis.com`).
5. **Authentication:** Use Google Identity Services **Authorization Code flow with PKCE** (recommended over deprecated implicit flow for SPAs) requesting least-privilege scope `https://www.googleapis.com/auth/drive.file` (accesses only files created by this app).
6. **Credential Configuration:** Create an **OAuth 2.0 Client ID** (Web application) and register exact **Authorised JavaScript Origins** (`http://localhost:8080`, `https://your-domain`) and redirect URIs.
7. **Secure Deployment:** Exchange authorization codes with PKCE verifier cleanly; never request broad `drive` scope when `drive.file` suffices.
8. **Request Structure (`multipart` upload):**
   ```text
   POST https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart
   Authorization: Bearer <USER_OAUTH_ACCESS_TOKEN>
   Content-Type: multipart/related; boundary=cozy_boundary
   -- Part 1: application/json -> { "name": "cozy-backup.json", "mimeType": "application/json" }
   -- Part 2: application/json -> <JSON backup payload>
   ```
9. **Response Structure:** `{ "kind": "drive#file", "id": "...", "name": "cozy-backup.json" }`.
10. **Error Handling:** Detect expired `401` tokens and prompt re-authorisation without discarding local IndexedDB data.
11. **Quotas:** Per-user and per-project Drive queries-per-minute limits apply; inspect Cloud Console quotas.
12. **Pricing Considerations:** Google Drive API calls are free within standard Google Cloud API quotas (files count toward the signed-in user's Google Drive storage quota).
13. **Privacy Considerations:** `drive.file` ensures Cozy Spin-a-Yarn cannot see any unrelated personal Drive files; Google OAuth App Verification is required before opening to external public users.
14. **Testing Instructions:** Add developer accounts under **Test Users** on the OAuth Consent Screen during development.
15. **Troubleshooting:** `origin_mismatch` or `redirect_uri_mismatch` errors mean the exact protocol, domain, and port are missing in Google Cloud Console OAuth settings.

---

### Provider 6: Firebase (Authentication & Cloud Firestore)

1. **Provider Purpose:** Optional cross-device family library sync with authenticated user accounts.
2. **Official Documentation:** [https://firebase.google.com/docs](https://firebase.google.com/docs).
3. **Account Requirements:** Firebase project linked to a Google Account.
4. **API Enablement:** Enable **Firebase Authentication** and **Cloud Firestore** in the Firebase Console.
5. **Authentication:** Firebase Auth SDK (Google Sign-In / Email-Password) issuing ID tokens verified automatically by Firestore Security Rules.
6. **Credential Configuration:** Public Firebase web config (`apiKey`, `projectId`, `appId`) identifies the project only—data security **must** be enforced through strict **Firestore Security Rules** (`allow read, write: if request.auth != null && request.auth.uid == userId;`).
7. **Secure Deployment:** Restrict Authorised Domains in Firebase Auth Settings to `localhost` (dev) and your production domain; deploy Firestore Rules before going live.
8. **Request Structure:** `setDoc(doc(db, 'users', uid, 'stories', storyId), storyPayload)`.
9. **Response Structure:** Firestore document snapshots (`doc.data()`).
10. **Error Handling:** Use Firestore offline persistence or fall back directly to Cozy Spin-a-Yarn's native IndexedDB store when offline.
11. **Quotas:** Daily Spark free-tier read/write/delete/storage limits apply; monitor usage in the Firebase Console.
12. **Pricing Considerations:** Free **Spark** tier for light usage and pay-as-you-go **Blaze** tier beyond free limits; check [https://firebase.google.com/pricing](https://firebase.google.com/pricing).
13. **Privacy Considerations:** Never make child profiles or family photos publicly readable in Cloud Storage or Firestore.
14. **Testing Instructions:** Validate Security Rules locally using the **Firebase Emulator Suite**.
15. **Troubleshooting:** `Missing or insufficient permissions` means a read/write violated your Firestore Security Rules or the user is signed out.

---

### Provider 7: Optional Image Generation Services (Gemini / Imagen / OpenAI Images)

1. **Provider Purpose:** Optional AI-generated storybook artwork complementing Cozy Spin-a-Yarn's curated and procedural SVGs.
2. **Official Documentation:** Gemini Image Generation ([https://ai.google.dev/gemini-api/docs](https://ai.google.dev/gemini-api/docs)) or OpenAI Images ([https://platform.openai.com/docs/guides/images](https://platform.openai.com/docs/guides/images)).
3. **Account Requirements:** Active developer/billing account with the chosen provider.
4. **API Enablement:** Enable the image generation model in AI Studio, Vertex AI, or OpenAI Platform.
5. **Authentication:** Server-side API key (`x-goog-api-key` or `Authorization: Bearer`) inside your serverless proxy only.
6. **Credential Configuration:** Store API key in server environment variables; inject a strict child-safe illustration style preamble server-side.
7. **Secure Deployment:** App sends sanitised scene summary → proxy prepends safety instructions → calls image endpoint → returns base64 image data URL.
8. **Request Structure:** JSON prompt + size/aspect ratio + safety filtering forwarded by proxy.
9. **Response Structure:** Base64-encoded PNG/JPEG rendered cleanly alongside a clear UI badge distinguishing AI artwork from procedural SVGs.
10. **Error Handling:** Automatically fall back to `IllustrationEngine.generateProceduralSVG()` on timeout, safety block, or quota exhaustion.
11. **Quotas:** Image models typically enforce stricter RPM limits than text models; check your project dashboard.
12. **Pricing Considerations:** Priced per generated image or image output tokens depending on model and resolution; consult live provider pricing pages.
13. **Privacy Considerations:** Never upload family photographs to external image endpoints without explicit adult consent.
14. **Testing Instructions:** Test proxy responses with simple cosy winter scene prompts first and verify offline fallback.
15. **Troubleshooting:** If external image URLs trigger browser CORS or print-preview blocks, convert/return base64 data URIs from your proxy.

---

©️ Copyright 2026 Subin Khullar. All rights reserved.
