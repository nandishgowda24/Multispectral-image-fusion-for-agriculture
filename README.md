# 🌾 Kisan Drishti — Multispectral Image Fusion for Agriculture

> **“Simple enough for a farmer, powerful enough for an agricultural engineering project.”**

**Kisan Drishti** is a responsive, farmer-friendly web application built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** that bridges precision agriculture and smallholder farmers. It reorganizes complex remote-sensing workflows into a plain-language, voice-assisted pipeline following the **10-Second Farmer UX Rule**:

1. **What is happening?** → Plain health summary (*Healthy / Needs Attention / Possible Problem*)
2. **Where is the problem?** → Exact bed-row & percentage coordinates with crosshair targeting
3. **What should I do?** → Prioritized, practical actions with English, Kannada & Hindi audio playback

---

## 📑 Table of Contents
1. [Complete Workflow (7 Stages)](#1-complete-workflow-7-stages)
2. [Tech Stack](#2-tech-stack)
3. [Implemented vs. Proposed Backend Architecture](#3-implemented-vs-proposed-backend-architecture)
4. [Exact Algorithms & Formulas](#4-exact-algorithms--formulas)
5. [Multilingual UI & Voice Accessibility](#5-multilingual-ui--voice-accessibility)
6. [Testing & Verification Methodology](#6-testing--verification-methodology)
7. [Limitations & Future Scope](#7-limitations--future-scope)
8. [Running Locally & Deployment](#8-running-locally--deployment)
9. [Complete Project Structure](#9-complete-project-structure)
10. [Quick Viva / Demo Guide](#10-quick-viva--demo-guide)
11. [Research Paper & Helpline](#11-research-paper--helpline)

---

## 1. Complete Workflow (7 Stages)

| Stage | Key Component(s) | What It Does |
| :--- | :--- | :--- |
| **1. Upload & Crop Select** | `UploadPage.tsx`, `CropSelector.tsx`, `CameraCaptureModal.tsx` | Drag-and-drop image upload, 1-click sample datasets (Tomato mulch bed / Wheat), **WebRTC live camera capture** (grid overlay, front/rear flip, mobile fallback), and **12 popular crop chips + custom crop input** to calibrate downstream phases. |
| **2. Fusion & Analysis** | `FusionLoadingPage.tsx`, `src/utils/imageAnalyzer.ts` | Client-side HTML5 Canvas processing computing `ExG` and `VARI` per pixel, generating enhanced fused visuals, health/stress PNG overlays, and spatial hotspot clusters alongside a 5-step progress indicator. |
| **3. Detection & Mapping** | `DetectionPage.tsx`, `FieldMap.tsx`, `RiskCard.tsx` | 3 Golden UX Questions banner, `Crop` chip, interactive layer toggles (**Original / Fused / Health / Stress / Problems**), **10% tactical coordinate grid**, bounding boxes, crosshair reticles, auto-zoom quick-jump buttons, and collapsible *Technical Details* modal. |
| **4. Prediction** | `PredictionPage.tsx`, `PredictionCard.tsx`, `src/utils/predictionEngine.ts` | Multi-horizon forecasts (**3-Day Immediate**, **7-Day Development**, **14-Day Yield Outlook**), interactive **Act Today vs. Delay (5+ Days)** comparison, plain farmer meaning on all 4 domain cards (Canopy, Moisture, Disease, Yield), per-hotspot trajectories, and voice readout. |
| **5. Simulation** | `SimulationPage.tsx`, `SimulationControls.tsx`, `src/utils/simulationEngine.ts` | Interactive *What-If* simulator with **4 one-click presets** (*Optimal Drip*, *Drought & Heatwave*, *Heavy Rain / Waterlogging*, *Cold Shock & High Humidity*), custom parameter toggles (Water, Temp, Fertilizer, Rainfall), 3-phase execution bar, *Original vs. Simulated* visualizer, dynamic hotspot radius scaling, economic impact, and voice readout. |
| **6. Advice & Voice** | `RecommendationPage.tsx`, `RecommendationCard.tsx`, `VoiceGuide.tsx`, `adviceSpeechGenerator.ts` | Priority-ordered recommendations with an interactive **3-language voice hub** (**English / ಕನ್ನಡ / हिन्दी**), full-advice or per-step audio playback, speech pace control (`0.75×` Easy Pace / `0.95×` Normal), and direct **Kisan Call Centre (`1800-180-1551`)** dial link. |
| **7. Official Field Report** | `ResultsSummaryPage.tsx`, `ReportSummary.tsx`, `FieldReportModal.tsx` | Certificate-style agricultural audit (`KD-YYYY-REP-...`) containing farm/crop dossier, acreage & coordinates, fused evidence map, ground-truth hotspot coordinates table, yield & ₹ economic valuation, 7-day farmer schedule, **print-ready PDF export** (`@media print`), and formatted **WhatsApp share**. |

Additional supporting pages: **Home** (`HomePage.tsx`), **History** (`HistoryPage.tsx`), **Settings** (`SettingsPage.tsx`), and **Help & FAQs** (`HelpPage.tsx`).

---

## 2. Tech Stack

- **Frontend:** React `18.3.1`, TypeScript `5.6.3` (strict mode)
- **Bundler / Dev Server:** Vite `5.4.11`
- **Styling & Icons:** Tailwind CSS `3.4.16`, `@media print` CSS, `lucide-react` `0.468.0`
- **Browser APIs (zero paid external APIs):**
  - HTML5 **Canvas 2D API** (client-side pixel processing & overlay generation)
  - **WebRTC `getUserMedia`** (in-app live camera capture)
  - **Web Speech Synthesis API** (native TTS in `en-IN`, `kn-IN`, `hi-IN`)
- **Backend Interface:** REST-ready service layer in `src/api/agriculturalService.ts` (`USE_MOCK_API = true`)

---

## 3. Implemented vs. Proposed Backend Architecture

| Layer | Actually Running Live (Browser Prototype) | Proposed Production Backend (`RESEARCH_PAPER.md`) |
| :--- | :--- | :--- |
| **Runtime** | Client-side React + TypeScript + HTML5 Canvas (no GPU server needed) | Python FastAPI + OpenCV + PyTorch (`agriculturalService.ts`) |
| **Band Registration & Fusion** | Canvas channel/contrast enhancement simulating fused vegetation contrast | **SIFT + RANSAC** $3\times3$ homography + **DRWF-v3** (2D DWT + 2-layer residual CNN refinement) |
| **Vegetation Index** | RGB-validated proxies: **`ExG`** and **`VARI`** | True radiometric **`NDVI = (NIR − Red) / (NIR + Red)`** from calibrated UAV sensors |
| **Hotspot Detection** | **24×24 spatial grid** + weighted centroids + **NMS (18% radius)** | Deep segmentation (U-Net / ViT) + drone EXIF GPS geotagging |
| **Prediction & Simulation** | Parametric crop & SWAP-style heuristic models with salt-burn interaction | Multi-season ML time-series + live weather (IMD) & IoT soil probes (ESP32) |
| **Storage** | In-browser React state + preloaded sample datasets | PostgreSQL / PostGIS multi-season field history |

> **Design Principle:** All processing runs locally in the browser for zero cloud latency, low rural bandwidth usage, and farm data privacy. Flipping `USE_MOCK_API = false` in `src/api/agriculturalService.ts` connects the UI directly to REST endpoints (`/api/upload`, `/api/fusion`, `/api/detection`, `/api/prediction`, `/api/simulation`, `/api/recommendation`, `/api/history`).

---

## 4. Exact Algorithms & Formulas

### A. Real-Time Image Analysis (`src/utils/imageAnalyzer.ts`)
Input images are resized to `width ≤ 960px` on an offscreen canvas and processed in a single **$O(W \times H)$** pass:

- **Excess Green (`ExG`)** — isolates green foliage from soil and plastic mulch:
  `ExG = 2G − R − B`
- **Visible Atmospherically Resistant Index (`VARI`)** — normalizes greenness against illumination changes:
  `VARI = (G − R) / (G + R − B)` *(guarded by `G + R − B > 10` to avoid divide-by-zero on shadows/black mulch)*
- **Canopy Mask:** `(G > 0.95R && G > 0.95B && ExG > 8) || VARI > 0.08`
- **3-Class Health Masking:**
  - 🟢 **Healthy:** `VARI > 0.18 || (G > 1.25R && ExG > 35)`
  - 🟡 **Needs Attention** (stress weight `1.2`): `VARI > 0.05 || (G ≥ R && ExG > 10)`
  - 🔴 **Possible Problem** (stress weight `2.6`): remaining canopy pixels (chlorosis / damaged foliage)
- **Fused Visualization Enhancement:** `R × 0.85`, `G × 1.35`, `B × 0.7` (on canopy pixels)
- **24 × 24 Spatial Grid + Weighted Centroids (`576` cells):**
  For cells with stress weight sum `W > 4`:
  `x̄ = Σ(x · w) / Σw`, `ȳ = Σ(y · w) / Σw`
  Mapped to field rows: `y < 36%` → **Bed Row 1 (North Mulch)**, `36–64%` → **Bed Row 2 (Center Drip)**, `y > 64%` → **Bed Row 3 (South Furrow)**.
- **Non-Maximum Suppression (NMS):** Sorts candidates by severity descending and suppresses duplicates within Euclidean distance `< 18%`, returning up to **3 distinct hotspots** with bounding boxes.

### B. Multi-Horizon Prediction (`src/utils/predictionEngine.ts`)
Uses real analyzed baseline metrics (`healthPercent`, `waterStress`, `diseaseRisk`, `cropType`, `problems`) to model **3-day, 7-day, and 14-day** trajectories under two contrasting scenarios (**Act Today** vs. **Delayed 5+ Days**) across canopy vigor, soil moisture, disease outbreak risk, yield retention, and per-hotspot evolution.

### C. Environmental Simulation (`src/utils/simulationEngine.ts`)
Computes a weighted physiological delta across 4 parameters:
`Δ = 8·water + 5·rain + 6·temp + 5·fert` *(clamped to `[22%, 96%]`)*
Includes a **−2.4 salt-burn toxicity penalty** when `fertilizer = high` is combined with dry soil (`waterLevel = dry` or `rainfall = low`). Dynamically scales hotspot radii (`0.45×` optimal, `1.5×` moderate, `2.4×` severe).

### D. Proposed Backend Fusion (`RESEARCH_PAPER.md`)
Documents **SIFT + RANSAC** projective homography registration followed by **DRWF-v3**: 2D Discrete Wavelet Transform decomposition → energy-weighted approximation fusion → spatial-frequency detail selection → Inverse DWT → lightweight 2-layer residual CNN refinement.

---

## 5. Multilingual UI & Voice Accessibility

- **Languages Supported:** English (`en-IN`), Kannada (`kn-IN` / ಕನ್ನಡ), and Hindi (`hi-IN` / हिन्दी) via `src/i18n/translations.ts` and Google Fonts (`Noto Sans Kannada`, `Noto Sans Devanagari`).
- **Voice Features (`VoiceGuide.tsx`, `adviceSpeechGenerator.ts`):**
  - Full-advice narration and individual step narration
  - Switch listening language independently of UI language
  - Adjustable playback pace: **Easy Pace (`0.75×`)** and **Normal (`0.95×`)**
  - Automatic best-voice selection (`findBestVoice`) with graceful fallback if a voice pack isn't installed
- **Farmer Helpline:** One-tap call link to the Government of India's toll-free **Kisan Call Centre (`1800-180-1551`)**

---

## 6. Testing & Verification Methodology

1. **Static Type Checking & Production Build (`tsc && vite build`):**
   - Verified strict TypeScript compilation and Vite bundling with **0 errors**.
   - Production bundle size: `index.html` **1.16 kB** (gzip `0.67 kB`), CSS **59.87 kB** (gzip `9.77 kB`), JS **429.25 kB** (gzip `118.73 kB`) — **~129 kB gzipped total**.
2. **Manual End-to-End Pipeline Testing:**
   - Tested across all 7 stages using **4 real tomato mulch-bed field images** (`public/sample-field/`), validating upload, crop selection, Canvas overlays, layer toggles, grid & auto-zoom, 3/7/14-day forecasts, 4 simulation presets, trilingual voice playback, WhatsApp share link, and PDF print output.
3. **Edge-Case & Guardrail Checks:**
   - Empty upload warning; `VARI` divide-by-zero guard (`denom > 10`); percentage normalization summing to `100%`; `img.onerror` graceful fallback; NMS `18%` duplicate suppression; simulation clamping `[22%, 96%]`; salt-burn penalty interaction; Web Speech API feature detection.
4. **Cross-Device & Print Verification:**
   - Verified **HTTP 200 OK** across `localhost:3000`, LAN IP, and Cloudflare Tunnel on mobile/tablet views, and visually verified print pagination (`@media print`).
5. **Automated Test Status (Transparent Note):**
   - Automated unit/E2E suites (Vitest / Playwright) are **not yet configured** in this repository and are planned alongside the Python backend integration. Benchmark tables in `RESEARCH_PAPER.md` describe the research evaluation design / target metrics for the proposed backend.

---

## 7. Limitations & Future Scope

### Current Limitations
- True radiometric NDVI requires calibrated physical NIR/RedEdge camera hardware rather than standard RGB smartphone cameras.
- Shadows, severe illumination changes, or green weeds can resemble healthy foliage in RGB-only segmentation.
- Forecast curves, soil-moisture figures, and economic values (₹/acre, tonnes) are parametric heuristics rather than multi-season trained ML models.
- Field history and settings are stored in client-side state (no persistent backend database yet).

### Future Scope
- **Backend API:** FastAPI + PyTorch + OpenCV service for SIFT/RANSAC alignment, DRWF-v3 fusion, and CNN/ViT disease classification (e.g., PlantVillage dataset).
- **Live Data Integration:** Weather APIs (IMD / OpenWeatherMap) and IoT soil moisture probes (ESP32).
- **Offline PWA & Geotagging:** Service-worker caching and real GPS extraction from drone/phone EXIF metadata.
- **Database:** PostgreSQL / PostGIS for multi-season crop health history and KVK reporting.

---

## 8. Running Locally & Deployment

### Prerequisites
- Node.js `v18+` and npm

### Commands
```bash
git clone https://github.com/nandishgowda24/Multispectral-image-fusion-for-agriculture.git
cd Multispectral-image-fusion-for-agriculture
npm install
npm run dev       # Starts Vite dev server at http://localhost:3000
npm run build     # Runs strict TypeScript check + production build (dist/)
npm run preview   # Previews the production build locally
```

On Windows, `start-server.bat` is also provided for quick startup.

---

## 9. Complete Project Structure

```text
Multispectral-image-fusion-for-agriculture/
├── index.html                           # Entry HTML with Kannada/Devanagari fonts
├── package.json                         # Dependencies and build scripts
├── postcss.config.js
├── tailwind.config.js                   # Custom agricultural color theme
├── tsconfig.json                        # Strict TypeScript configuration
├── vite.config.ts                       # Vite config (allowedHosts enabled)
├── start-server.bat                     # Windows quick-start script
├── README.md                            # Complete project documentation (this file)
├── RESEARCH_PAPER.md                    # IEEE-format research manuscript (DRWF framework)
├── public/
│   └── sample-field/                    # 4 real tomato mulch-bed field images
│       ├── tomato_field_wide.jpg
│       ├── tomato_field_spraying.jpg
│       ├── tomato_plant_close1.jpg
│       └── tomato_plant_close2.jpg
└── src/
    ├── main.tsx                         # React entry point
    ├── App.tsx                          # Global state & 7-stage view router
    ├── index.css                        # Tailwind styles & @media print PDF CSS
    ├── vite-env.d.ts
    ├── types/index.ts                   # Shared TypeScript interfaces
    ├── i18n/translations.ts             # English, Kannada & Hindi dictionary
    ├── data/demoFields.ts               # Sample bands, history & demo data
    ├── api/agriculturalService.ts       # REST-ready API abstraction (USE_MOCK_API)
    ├── utils/
    │   ├── imageAnalyzer.ts             # Canvas ExG/VARI, 24×24 grid, centroids, NMS
    │   ├── predictionEngine.ts          # 3/7/14-day forecasts & Act vs Delay models
    │   ├── simulationEngine.ts          # 4-factor simulation, presets & salt-burn rule
    │   └── adviceSpeechGenerator.ts     # Localized speech text & BCP-47 voice matcher
    └── components/
        ├── HomePage.tsx                 # Hero welcome & workflow overview
        ├── UploadPage.tsx               # Upload, presets, camera & crop flow
        ├── UploadBox.tsx                # Drag-and-drop image picker
        ├── ImagePreview.tsx             # Uploaded band preview cards
        ├── CameraCaptureModal.tsx       # WebRTC live viewfinder & mobile fallback
        ├── CropSelector.tsx             # 12 crop chips + custom variety input
        ├── FusionLoadingPage.tsx        # Runs pixel analysis + 5-step progress UI
        ├── LoadingScreen.tsx            # Animated fusion stepper UI
        ├── DetectionPage.tsx            # 3 Golden Questions, health card & map
        ├── FieldMap.tsx                 # Layers, crosshairs, auto-zoom & 10% grid
        ├── HealthCard.tsx               # Overall canopy health gauge
        ├── RiskCard.tsx                 # Hotspot card with coordinates & focus trigger
        ├── TechDetailsModal.tsx         # Optional NDVI/spectral details modal
        ├── PredictionPage.tsx           # Horizon tabs, Act vs Delay & hotspot trends
        ├── PredictionCard.tsx           # Domain card with confidence & telemetry toggle
        ├── SimulationPage.tsx           # Interactive What-If visualizer & metrics
        ├── SimulationControls.tsx       # 4 presets + custom toggles + run button
        ├── RecommendationPage.tsx       # Priority advice + 3-language voice hub
        ├── RecommendationCard.tsx       # Action card with per-step listen button
        ├── VoiceGuide.tsx               # Reusable Web Speech Synthesis button
        ├── ResultsSummaryPage.tsx       # Final summary view
        ├── ReportSummary.tsx            # Audit dossier, hotspot table & 7-day plan
        ├── FieldReportModal.tsx         # Print/PDF sheet & WhatsApp share
        ├── HistoryPage.tsx              # Past scans & comparison view
        ├── SettingsPage.tsx             # Farmer profile & preferences
        ├── HelpPage.tsx                 # FAQs & Kisan Helpline 1800-180-1551
        ├── HelpCard.tsx
        ├── Navbar.tsx                   # Top navigation bar
        ├── Sidebar.tsx                  # Collapsible desktop sidebar
        ├── LanguageSelector.tsx         # Global language switcher
        ├── ProgressSteps.tsx            # Multi-stage workflow stepper
        ├── WorkflowStepper.tsx
        ├── Legend.tsx                   # Color-zone legend
        ├── Notification.tsx
        ├── NotificationCenter.tsx
        └── ErrorMessage.tsx
```

---

## 10. Quick Viva / Demo Guide (2 Minutes)

1. **Home:** Switch UI language (`English → ಕನ್ನಡ → हिन्दी → English`).
2. **Upload:** Click **Load 4 Tomato Photos** (or Camera Capture) → select/enter crop type.
3. **Detection:** Highlight the 3 Golden Questions, toggle **Fused / Health / Stress** layers + **`📐 Grid`**, and click **Spot #1–#3** to auto-zoom.
4. **Prediction:** Switch **3/7/14-Day** and compare **Act Today vs. Delay (5+ Days)**.
5. **Simulation:** Click **Drought & Heatwave** (stress expands red) → **Optimal Drip** (recovery green).
6. **Advice:** Switch voice language (`en`/`kn`/`hi`) and play audio at `0.75×` Easy Pace.
7. **Report:** Show Certificate ID, hotspot table, yield valuation, 7-day plan, **Print / Save PDF**, and **Share WhatsApp**.

---

## 11. Research Paper & Helpline

- Full IEEE-style manuscript: [`RESEARCH_PAPER.md`](./RESEARCH_PAPER.md)
- Repository: [https://github.com/nandishgowda24/Multispectral-image-fusion-for-agriculture](https://github.com/nandishgowda24/Multispectral-image-fusion-for-agriculture)
- Government of India **Kisan Call Centre** (24×7 Toll-Free): **`1800-180-1551`**
