# 🌾 Kisan Drishti - Multispectral Image Fusion for Agriculture

> **“Simple enough for a farmer, powerful enough for an agricultural project.”**

A modern, responsive, farmer-friendly frontend web application built with **React**, **TypeScript**, and **Tailwind CSS**. Designed specifically to bridge advanced remote sensing (multispectral drone/satellite band fusion) with day-to-day farm management for farmers, field officers, and agricultural researchers.

---

## 🌟 Key Features

### 1. Complete 5-Stage Agricultural Workflow
- **UPLOAD IMAGE**: Drag-and-drop multispectral bands (NIR, Red, Green, RedEdge, RGB) or use 1-click sample presets and camera capture.
- **DETECTION**: Interactive field health map with layer toggles (Original RGB, Fused, Health/NDVI, Moisture Stress, Problem Hotspots).
- **PREDICTION**: AI-based 7–14 day forecast of crop health, water stress, and disease risk with honest disclaimers.
- **SIMULATION**: Test environmental "What-If" scenarios (Water Level, Temperature, Fertilizer, Expected Rainfall) with real-time visual field updates.
- **RECOMMENDATION**: Prioritized practical farming actions (🔴 High, 🟡 Medium, 🟢 Low) with integrated audio narration.
- **FIELD REPORT**: Printable official PDF report with WhatsApp sharing and Kisan Call Centre helpline integration.

### 2. 🌾 10-Second Farmer UX Rule
Every analysis immediately answers the three essential questions for a farmer:
1. **What is happening?** → *"Your crops are mostly healthy with strong leaf growth."*
2. **Where is the problem?** → *"North-East corner needs water, western perimeter needs physical check."*
3. **What should I do?** → *"Water the marked dry areas and walk the western fence."*

### 3. 🌐 Trilingual Localization & Accessibility
- **English**
- **Kannada (ಕನ್ನಡ)**
- **Hindi (हिन्दी)**
- Switch languages instantly from the top-right selector.
- **Voice Guide (🔊 Audio Read-Out)**: Integrated Web Speech Synthesis for hands-free audio playback in English, Kannada, and Hindi.
- Large buttons (48–56px touch targets), high contrast, rounded cards, and zero mathematical jargon on main screens.

### 4. 🔬 Optional Technical Details for Agronomists & Officers
Hidden safely behind an optional **"View Technical Details"** modal:
- Mean NDVI Calculation: $\text{NDVI} = \frac{\text{NIR} - \text{RED}}{\text{NIR} + \text{RED}} = 0.74$
- Individual NIR (68%) and Red (8%) reflectance percentages
- Fusion Algorithm: Deep Residual Wavelet Fusion (DRWF-v3)
- Spatial Ground Resolution: 0.25 m / pixel (UAV array)

### 5. 🔌 Backend & API Ready Structure
All operations are decoupled into clean TypeScript service functions in `src/api/agriculturalService.ts`:
- `uploadImages()` → `POST /api/upload`
- `fuseImages()` → `POST /api/fusion`
- `detectCropCondition()` → `POST /api/detection`
- `predictCropRisk()` → `POST /api/prediction`
- `runSimulation()` → `POST /api/simulation`
- `generateRecommendations()` → `POST /api/recommendation`
- `getAnalysisHistory()` → `GET /api/history`

Easily switch `USE_MOCK_API = false` when connecting to a Python / PyTorch / OpenCV backend.

---

## 🚀 Running the Application

### Prerequisites
- Node.js (v18+)

### Development Server
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
multispectral-agri-app/
├── index.html                    # Entry HTML with multi-script Indian fonts
├── package.json
├── tailwind.config.js            # Custom agricultural color palette
├── tsconfig.json
├── vite.config.ts
├── src/
│   ├── main.tsx
│   ├── App.tsx                   # Main router and global application state
│   ├── index.css                 # Global Tailwind styles & print CSS
│   ├── types/
│   │   └── index.ts              # Data models and interfaces
│   ├── i18n/
│   │   └── translations.ts       # Full English, Kannada, and Hindi dictionary
│   ├── api/
│   │   └── agriculturalService.ts# REST-ready API service
│   ├── data/
│   │   └── demoFields.ts         # Preloaded sample fields and bands
│   └── components/
│       ├── Navbar.tsx            # Responsive desktop & mobile bottom nav
│       ├── LanguageSelector.tsx  # Trilingual switcher dropdown
│       ├── WorkflowStepper.tsx   # Visual 5-step progress indicator
│       ├── VoiceGuide.tsx        # Multilingual Speech synthesis audio
│       ├── FieldMap.tsx          # Interactive SVG multispectral field map
│       ├── TechDetailsModal.tsx  # NDVI and remote sensing technical panel
│       ├── FieldReportModal.tsx  # Printable certificate & WhatsApp share
│       ├── NotificationCenter.tsx# Alert notification drawer
│       ├── HomePage.tsx          # Farmer welcome hero & workflow cards
│       ├── UploadPage.tsx        # Drag & drop upload & validation
│       ├── FusionLoadingPage.tsx # Animated multispectral fusion loader
│       ├── DetectionPage.tsx     # Health scores, problem cards, 10s rule
│       ├── PredictionPage.tsx    # 7–14 day AI risk forecasts
│       ├── SimulationPage.tsx    # Interactive weather & water simulation
│       ├── RecommendationPage.tsx# Actionable advice sorted by priority
│       ├── ResultsSummaryPage.tsx# Final field summary
│       ├── HistoryPage.tsx       # Past scans & visual comparison graph
│       ├── SettingsPage.tsx      # Farmer profile & audio preferences
│       └── HelpPage.tsx          # FAQs & Kisan Helpline 1800-180-1551
```
