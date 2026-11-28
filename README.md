# VayuTwin AI — Urban Air & Lung Digital Twin
🔗 **Live Demo:** [https://vayutwin-ai.vercel.app](https://vayutwin-ai.vercel.app)

A modern, mobile-first React + Vite + Tailwind CSS application engineered with a sleek dark forest-green (`#071A12`), deep emerald (`#0F2E20`), and glassmorphic UI.

---

## 4 Core Modules on a Single Responsive Dashboard

### 1. Hyper-Local Live Smog Radar (Real APIs, No API Key Required)
- **Open-Meteo Geocoding & Air Quality APIs**:
  - Live query to `geocoding-api.open-meteo.com/v1/search` and `air-quality-api.open-meteo.com/v1/air-quality?current=us_aqi,pm2_5,pm10,nitrogen_dioxide&hourly=pm2_5,us_aqi&forecast_days=1`.
- **6 Quick City Chips**: Direct switching between **Delhi, Bhopal, Mumbai, Bengaluru, Lucknow, Kolkata**.
- **'Use My GPS Location'**: Pinpoints coordinates via browser GPS `navigator.geolocation`.
- **Atmospheric Telemetry**: Live US AQI, $PM_{2.5}$ ($\mu g/m^3$), $PM_{10}$, and $NO_2$.
- **Daily Cigarette Equivalent Badge**: Calculated via the Berkeley Earth formula `((PM2.5 / 22).toFixed(1) cigarettes/day)`.
- **24-Hour 'Golden Clean-Air Window' Bar**: Algorithmic detection of the safest 3-hour period today (e.g. *01:00 PM – 04:00 PM*), marking peak winter smog danger hours in red/amber.
- **Clean Loading Skeletons & Calibrated Winter Smog Baseline Fallback**.

---

### 2. Family & Lifestyle Profiler
- **Household Vulnerability**: *Kids at Home*, *Elderly (60+)*, *Asthma/Respiratory Sensitivity*, *Healthy Adults*.
- **Daily Commute**: *Petrol Car*, *Two-Wheeler*, *Metro/EV Bus*, *Work From Home*.
- **Indoor Habits**: *Gas Stove (No Chimney)*, *Agarbatti/Dhoop Daily*, *Cross-Ventilation Open*, *Air Purifier/Plants*.
- **Composite Lung Stress Index**: Real-time `/100` score calculating biological risk load.

---

### 3. Gemini AI Action Engine & Interactive 'What-If' Digital Twin Simulator
- **Seamless Gemini 2.5 Flash Integration (Native Fetch)**:
  - Calls `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent` with `responseMimeType: "application/json"`.
  - Zero external SDK dependency issues.
  - Reads key from `import.meta.env.VITE_GEMINI_API_KEY` or `localStorage.getItem('gemini_api_key')`.
  - Top navbar **'AI Key'** button to paste/save key in 2 seconds.
  - **Intelligent City & Profile-Aware Fallback Generator**: Works out-of-the-box with rich location-specific data even with no API key set or if rate-limited.
- **Glowing 'Generate My AI Clean-Air Twin' CTA**:
  - Sends user city, live AQI, $PM_{2.5}$, Golden Window hours, family profile, commute, and habits.
  - Returns structured JSON with `personalizedRiskSummary` and 6 Indian-context recommendations across 3 categories (*Low-Emission Daily Routines*, *Indoor Air Quality Hacks*, *Sustainable Alternatives*).
- **The Hero Scorecard with Animated Counters**:
  - **Toxic Smoke Avoided**: `X.X Cigarettes / week`
  - **Indoor Air Cleaner By**: `XX% PM2.5 Reduction`
  - **Carbon Footprint Cut**: `XX kg CO2 / month`
  - **Wallet Savings**: `₹XXXX / month`
- **'Before vs. After' Lung Exposure Visual Bar**: Direct visual comparison of baseline particulate load vs. simulated digital twin protected zone.
- **Interactive Toggles & Weekly Frequency Sliders (1–7 Days/Week)**: Real-time scaling of cigarettes, $PM_{2.5}$ reduction, $CO_2$ abatement, and ₹ rupee savings.
- **1-Click Copy Twin Prescription**: Shareable clinical summary for family members.

---

### 4. Ghar Ka Smog Scanner (Multimodal Gemini Vision Indoor Air Auditor)
- **AI Room Smog Scanner (Gemini Vision)**:
  - Drag-and-drop / file upload with mobile camera support (`accept="image/*" capture="environment"`).
  - Auto-resizing on HTML5 Canvas (max 1024px, JPEG quality 0.8) with base64 data extraction for fast Gemini calls.
  - **3 One-Click Judge Presets**:
    1. *Winter Bedroom Window* (window draft leakage & cold floor inversion).
    2. *Indian Kitchen Without Chimney* (open burner combustion & $NO_2$ plumes).
    3. *Living Room with Incense & Curtains* (smoldering agarbatti smoke & static fabric soot trap).
- **Gemini 2.5 Flash Vision Multimodal Analysis**:
  - Sends image + live City & $PM_{2.5}$ via `inlineData` to Gemini 2.5 Flash Vision.
  - Returns structured `roomSealScore` (0-100), status badge (*High Smog Leakage*, *Moderate Trap*, *Well Protected*), 2-sentence visual diagnosis, and 3 hotspot findings.
- **Visual Hotspot Fixes & Low-Cost Indian Hacks**:
  - Zone titles, risk levels (*High* / *Medium*), practical Indian hacks (damp towel rolls, silicone tape, exhaust timing, brass diya swaps), particulate reduction %, and avoided cigarettes.
- **Direct Scorecard Integration**:
  - **'+ Add All Room Fixes to My Impact Simulator'** button injects discovered room fixes straight into the main Digital Twin Scorecard, recalculating metrics in real time.

---

## Getting Started

```powershell
npm run dev     # Starts Vite development server
npm run build   # Production build verified in dist/
```
