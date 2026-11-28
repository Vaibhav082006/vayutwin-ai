// Gemini 2.5 Flash Native Fetch Service & Intelligent Digital Twin Fallback Generator

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

/**
 * Retrieves the Gemini API key from import.meta.env or localStorage
 */
export function getGeminiApiKey() {
  const envKey = import.meta.env?.VITE_GEMINI_API_KEY;
  if (envKey && envKey.trim().length > 5) return envKey.trim();
  const localKey = localStorage.getItem('gemini_api_key');
  if (localKey && localKey.trim().length > 5) return localKey.trim();
  return '';
}

/**
 * Saves the Gemini API key to localStorage
 */
export function saveGeminiApiKey(key) {
  if (!key || key.trim().length === 0) {
    localStorage.removeItem('gemini_api_key');
  } else {
    localStorage.setItem('gemini_api_key', key.trim());
  }
}

/**
 * Utility to resize an uploaded image file on an HTML5 canvas
 * Max dimension 1024px, JPEG quality 0.8, returns clean base64 data
 */
export async function resizeImageToMax1024(fileOrBlob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        const maxDim = 1024;

        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        const base64Data = dataUrl.split(',')[1];

        resolve({
          dataUrl,
          base64Data,
          mimeType: 'image/jpeg',
          width,
          height
        });
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(fileOrBlob);
  });
}

/**
 * 3 One-Click Sample Room Scenarios with rich SVG graphics and calibrated findings
 */
export const SAMPLE_ROOM_SCENARIOS = [
  {
    id: 'bedroom',
    name: 'Winter Bedroom Window',
    tag: 'Window Gap & Inversion Infiltration',
    icon: 'BedDouble',
    // High-craft SVG room blueprint illustration
    previewSvg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
      <rect width="600" height="400" fill="%23071A12"/>
      <rect x="20" y="20" width="560" height="360" rx="16" fill="%230F2E20" stroke="%2310B981" stroke-width="2" stroke-opacity="0.3"/>
      <!-- Window with cold smog draft -->
      <rect x="180" y="50" width="240" height="180" rx="8" fill="%23040F0B" stroke="%23EF4444" stroke-width="3" stroke-dasharray="6,4"/>
      <line x1="300" y1="50" x2="300" y2="230" stroke="%23EF4444" stroke-width="2"/>
      <line x1="180" y1="140" x2="420" y2="140" stroke="%23EF4444" stroke-width="2"/>
      <text x="300" y="100" fill="%23FCA5A5" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Unsealed Window Gap (High Leakage)</text>
      <!-- Hazy Smog Particles Outside -->
      <circle cx="210" cy="80" r="4" fill="%23EF4444" opacity="0.8"/>
      <circle cx="390" cy="90" r="5" fill="%23EF4444" opacity="0.7"/>
      <circle cx="260" cy="180" r="6" fill="%23EF4444" opacity="0.6"/>
      <path d="M 220 235 Q 260 270 300 240 T 380 270" stroke="%23EF4444" stroke-width="3" fill="none" opacity="0.8"/>
      <text x="300" y="285" fill="%23F87171" font-family="sans-serif" font-size="12" text-anchor="middle">Cold Inversion Smog Infiltration Zone</text>
      <!-- Bed & Sleeping Zone -->
      <rect x="150" y="295" width="300" height="75" rx="10" fill="%23133A28" stroke="%2310B981" stroke-width="2"/>
      <rect x="170" y="305" width="70" height="30" rx="4" fill="%231F5E43"/>
      <rect x="360" y="305" width="70" height="30" rx="4" fill="%231F5E43"/>
      <text x="300" y="345" fill="%236EE7B7" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Child &amp; Family Sleeping Alveoli Zone</text>
    </svg>`
  },
  {
    id: 'kitchen',
    name: 'Indian Kitchen Without Chimney',
    tag: 'Unvented Gas Stove & NO2 Thermal Plume',
    icon: 'Flame',
    previewSvg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
      <rect width="600" height="400" fill="%23071A12"/>
      <rect x="20" y="20" width="560" height="360" rx="16" fill="%230F2E20" stroke="%23F59E0B" stroke-width="2" stroke-opacity="0.3"/>
      <!-- Countertop & Gas Stove -->
      <rect x="60" y="240" width="480" height="120" rx="10" fill="%230D2818" stroke="%2310B981" stroke-width="2"/>
      <!-- Burner 1 & 2 -->
      <ellipse cx="200" cy="270" rx="45" ry="15" fill="%23164732" stroke="%23F59E0B" stroke-width="2"/>
      <ellipse cx="400" cy="270" rx="45" ry="15" fill="%23164732" stroke="%23F59E0B" stroke-width="2"/>
      <!-- NO2 Plumes Rising -->
      <path d="M 200 250 C 180 180, 220 140, 200 90" stroke="%23F97316" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.9"/>
      <path d="M 400 250 C 420 180, 380 140, 400 90" stroke="%23F97316" stroke-width="5" stroke-linecap="round" fill="none" opacity="0.9"/>
      <!-- Danger Missing Chimney Zone -->
      <rect x="180" y="50" width="240" height="60" rx="8" fill="%23450A0A" stroke="%23EF4444" stroke-width="2" stroke-dasharray="6,4"/>
      <text x="300" y="85" fill="%23FCA5A5" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">NO CHIMNEY / EXHAUST HOOD</text>
      <text x="300" y="160" fill="%23FDBA74" font-family="sans-serif" font-size="13" text-anchor="middle">NO2 Spikes to 350 ppb + Ultrafine Soot</text>
    </svg>`
  },
  {
    id: 'living_room',
    name: 'Living Room with Incense & Curtains',
    tag: 'Smoldering Agarbatti & Fabric Soot Trap',
    icon: 'Sparkles',
    previewSvg: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="100%" height="100%">
      <rect width="600" height="400" fill="%23071A12"/>
      <rect x="20" y="20" width="560" height="360" rx="16" fill="%230F2E20" stroke="%2334D399" stroke-width="2" stroke-opacity="0.3"/>
      <!-- Pooja Mandir / Incense Table -->
      <rect x="60" y="160" width="160" height="200" rx="8" fill="%23092418" stroke="%23F59E0B" stroke-width="2"/>
      <text x="140" y="200" fill="%23FBBF24" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">Pooja Mandir</text>
      <!-- Agarbatti Smoke -->
      <path d="M 140 220 C 130 180, 160 140, 140 100 T 170 50" stroke="%23F43F5E" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.9"/>
      <text x="140" y="80" fill="%23FDA4AF" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">Dense PAH Soot</text>
      <!-- Sofa & Curtains -->
      <rect x="280" y="220" width="260" height="140" rx="12" fill="%23113A28" stroke="%2310B981" stroke-width="2"/>
      <text x="410" y="270" fill="%236EE7B7" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Fabric Sofa &amp; Drapes</text>
      <text x="410" y="300" fill="%23A7F3D0" font-family="sans-serif" font-size="11" text-anchor="middle">Soot accumulates in static fibers</text>
    </svg>`
  }
];

/**
 * Calibrated fallback generator for Room Scanner scenarios
 */
export function getSampleRoomFallback(scenarioId, cityName = 'Delhi NCR', currentPM25 = 185) {
  const pmScale = Math.max(0.7, Math.min(2.4, currentPM25 / 150));

  if (scenarioId === 'kitchen' || scenarioId?.toLowerCase().includes('kitchen')) {
    return {
      roomSealScore: 38,
      statusBadge: 'High Smog Leakage',
      summary: `Visual scan of this Indian kitchen reveals unvented open-flame LPG combustion without a dedicated chimney or high-velocity exhaust fan. During cooking, localized NO2 and ultrafine soot concentrations spike drastically above ${cityName} outdoor levels.`,
      detectedIssues: [
        {
          zoneTitle: 'Unvented Gas Burner Combustion Zone',
          riskLevel: 'High',
          lowCostIndianHack: 'Install a high-RPM 12-inch window exhaust fan (₹650) and run for 15 mins during and 10 mins post-cooking with kitchen doors shut.',
          directImpactExplanation: 'Purges toxic nitrogen dioxide (NO2) and carbon monoxide plumes before they migrate into children’s bedrooms.',
          pm25ReductionPercent: 32,
          cigarettesAvoidedPerWeek: Number((5.2 * pmScale).toFixed(1))
        },
        {
          zoneTitle: 'Oil Vapor & Splatter Particulate Reservoir',
          riskLevel: 'Medium',
          lowCostIndianHack: 'Always use stainless steel lids during tadka and frying to condense lipid smoke into steam.',
          directImpactExplanation: 'Prevents aerosolized cooking oils from combining with airborne PM2.5 to form sticky, lung-penetrating aerosol complexes.',
          pm25ReductionPercent: 20,
          cigarettesAvoidedPerWeek: Number((3.4 * pmScale).toFixed(1))
        },
        {
          zoneTitle: 'Lack of Negative Pressure Draft',
          riskLevel: 'Medium',
          lowCostIndianHack: 'Crack a small opposite window 2 inches only while exhaust is running to create a positive pressure outward push.',
          directImpactExplanation: 'Directs kitchen fumes outwards rather than allowing them to backflow into the living and sleeping quarters.',
          pm25ReductionPercent: 18,
          cigarettesAvoidedPerWeek: Number((2.8 * pmScale).toFixed(1))
        }
      ],
      isAiVision: false,
      modelName: 'Calibrated Digital Twin Engine'
    };
  }

  if (scenarioId === 'living_room' || scenarioId?.toLowerCase().includes('incense') || scenarioId?.toLowerCase().includes('living')) {
    return {
      roomSealScore: 54,
      statusBadge: 'Moderate Trap',
      summary: `Visual scan detects continuous combustion from incense/dhoop near the living area, combined with high-surface-area fabric drapes. In ${cityName}'s winter smog, smoldering charcoal sticks turn living rooms into closed particulate chambers.`,
      detectedIssues: [
        {
          zoneTitle: 'Smoldering Pooja Agarbatti Combustion',
          riskLevel: 'High',
          lowCostIndianHack: 'Switch from charcoal agarbatti to pure brass diya with cow ghee or electric ultrasonic camphor warmers.',
          directImpactExplanation: 'Eliminates carcinogenic polycyclic aromatic hydrocarbons (PAHs) that equal smoking 15–20 cigarettes per room.',
          pm25ReductionPercent: 35,
          cigarettesAvoidedPerWeek: Number((5.6 * pmScale).toFixed(1))
        },
        {
          zoneTitle: 'Static Fabric Drapes & Carpet Reservoir',
          riskLevel: 'Medium',
          lowCostIndianHack: 'Damp-mop floors with warm water twice weekly instead of dry broom sweeping (jhadu) which kicks soot back into breathing air.',
          directImpactExplanation: 'Stops settled micro-soot from being re-suspended into the breathing zone by footsteps and drafts.',
          pm25ReductionPercent: 22,
          cigarettesAvoidedPerWeek: Number((3.6 * pmScale).toFixed(1))
        },
        {
          zoneTitle: 'Balcony Slider Perimeter Leakage',
          riskLevel: 'Medium',
          lowCostIndianHack: 'Apply ₹50 self-adhesive brush weather-stripping along the sliding door vertical meeting rails.',
          directImpactExplanation: 'Blocks ambient road smog from entering through the high-draft perimeter of large balcony sliding panels.',
          pm25ReductionPercent: 20,
          cigarettesAvoidedPerWeek: Number((3.1 * pmScale).toFixed(1))
        }
      ],
      isAiVision: false,
      modelName: 'Calibrated Digital Twin Engine'
    };
  }

  // Default: Winter Bedroom Window
  return {
    roomSealScore: 46,
    statusBadge: 'High Smog Leakage',
    summary: `Visual scan of this bedroom identifies significant perimeter draft gaps along the window frame and sills directly facing outdoor smog. Cold winter thermal inversion air from ${cityName} is continuously infiltrating the sleeping zone.`,
    detectedIssues: [
      {
        zoneTitle: 'Unsealed Window Sills & Glass Gaps',
        riskLevel: 'High',
        lowCostIndianHack: 'Roll a damp cotton towel or apply ₹50 silicone weather-strip tape along the bottom sill every evening before 7 PM.',
        directImpactExplanation: 'Blocks cold nocturnal inversion smog from drafting into the bedroom under window sashes during sleeping hours.',
        pm25ReductionPercent: 30,
        cigarettesAvoidedPerWeek: Number((5.0 * pmScale).toFixed(1))
      },
      {
        zoneTitle: 'Heavy Static Dust-Trapping Drapes',
        riskLevel: 'Medium',
        lowCostIndianHack: 'Shake drapes only during the Golden Clean-Air Window (1–4 PM) and switch to washable tight-weave cotton curtains.',
        directImpactExplanation: 'Prevents synthetic curtain fabrics from acting as static collectors that release fine soot particles during bedtime.',
        pm25ReductionPercent: 18,
        cigarettesAvoidedPerWeek: Number((3.0 * pmScale).toFixed(1))
      },
      {
        zoneTitle: 'Floor-Level Inhalation Micro-Zone',
        riskLevel: 'Medium',
        lowCostIndianHack: 'Elevate child/toddler sleeping mattress by at least 6 inches from the floor and run a bedroom HEPA fan on Level 2.',
        directImpactExplanation: 'Dense cold particulate soot settles within 12 inches of the floor; elevating beds keeps breathing zones above the soot layer.',
        pm25ReductionPercent: 24,
        cigarettesAvoidedPerWeek: Number((4.1 * pmScale).toFixed(1))
      }
    ],
    isAiVision: false,
    modelName: 'Calibrated Digital Twin Engine'
  };
}

/**
 * Multimodal Gemini 2.5 Flash Vision Indoor Air Auditor
 * Sends base64 image + live City & PM2.5 to Gemini Vision API with clean fallback
 */
export async function analyzeRoomSmogWithVision({
  base64Image,
  mimeType = 'image/jpeg',
  cityName = 'Delhi NCR',
  currentPM25 = 185,
  scenarioId = 'bedroom'
}) {
  const apiKey = getGeminiApiKey();

  // If no API key or image is missing, return calibrated fallback
  if (!apiKey || !base64Image) {
    return getSampleRoomFallback(scenarioId, cityName, currentPM25);
  }

  const promptText = `
You are the Chief Indoor Air Quality Inspector & Pulmonary Environmental Auditor for "VayuTwin AI — Ghar Ka Smog Scanner".
Analyze this indoor room image. The room is located in ${cityName}, where outdoor PM2.5 is currently ${currentPM25} µg/m³ (severe winter smog).

Evaluate the room's physical sealing, potential pollution entry points (window gaps, unvented combustion, dust traps, incense, door drafts), and recommend low-cost Indian household fixes.

Respond with ONLY valid JSON matching this EXACT schema:
{
  "roomSealScore": 58,
  "statusBadge": "Must be one of: 'High Smog Leakage', 'Moderate Trap', or 'Well Protected'",
  "summary": "A sharp 2-sentence visual diagnosis of what you see in the room and how outdoor smog or indoor combustion is affecting the breathing zone.",
  "detectedIssues": [
    {
      "zoneTitle": "Short title of visual finding (e.g., 'Unsealed Window Sill', 'Open Gas Flame NO2 Trap')",
      "riskLevel": "Must be: 'High' or 'Medium'",
      "lowCostIndianHack": "Practical, zero/low-cost Indian household fix (mention items like damp rolled towel, silicone tape, exhaust fan timing, brass diya, wiping with damp cloth)",
      "directImpactExplanation": "One clear sentence explaining how this fix directly prevents lung damage or cuts indoor toxic particulates",
      "pm25ReductionPercent": 24,
      "cigarettesAvoidedPerWeek": 4.5
    }
  ]
}

RULES:
- Return exactly 3 items in detectedIssues.
- pm25ReductionPercent: integer between 15 and 45.
- cigarettesAvoidedPerWeek: number between 2.0 and 8.0 calibrated to PM2.5=${currentPM25}.
- Return ONLY valid JSON with no markdown backticks.
`;

  try {
    const url = `${GEMINI_API_URL}?key=${apiKey}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [
              {
                inlineData: {
                  mimeType: mimeType,
                  data: base64Image
                }
              },
              {
                text: promptText
              }
            ]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2
        }
      }),
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (!response.ok) {
      console.warn('Gemini Vision API status:', response.status);
      return getSampleRoomFallback(scenarioId, cityName, currentPM25);
    }

    const data = await response.json();
    const textOutput = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textOutput) throw new Error('Empty response from Gemini Vision');

    const cleaned = textOutput.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleaned);

    if (parsed.detectedIssues && parsed.detectedIssues.length >= 3) {
      return {
        ...parsed,
        isAiVision: true,
        modelName: 'Gemini 2.5 Flash Vision'
      };
    }

    throw new Error('Incomplete JSON schema returned');
  } catch (err) {
    console.warn('Gemini Vision error, using calibrated fallback:', err);
    return getSampleRoomFallback(scenarioId, cityName, currentPM25);
  }
}

/**
 * Generate personalized 4-pillar clean-air twin recommendations using Gemini 2.5 Flash
 */
export async function generateCleanAirTwin({
  cityName,
  currentAQI,
  currentPM25,
  goldenWindowText,
  selectedMembers,
  selectedCommute,
  selectedHabits
}) {
  const apiKey = getGeminiApiKey();

  // If no API key is set, use intelligent city & profile-aware fallback
  if (!apiKey) {
    return generateFallbackTwin({
      cityName,
      currentAQI,
      currentPM25,
      goldenWindowText,
      selectedMembers,
      selectedCommute,
      selectedHabits,
      isFallback: true
    });
  }

  const promptText = `
You are the Chief Atmospheric & Environmental Pulmonologist for "VayuTwin AI — Urban Air & Lung Digital Twin".
Analyze this live Indian urban profile and generate a structured JSON action plan:

City: ${cityName}
Live US AQI: ${currentAQI}
Live PM2.5: ${currentPM25} µg/m³
Safest Golden Clean-Air Window: ${goldenWindowText}
Household Vulnerability: ${selectedMembers.join(', ') || 'Healthy Adults'}
Daily Commute Mode: ${selectedCommute}
Active Indoor Habits: ${selectedHabits.join(', ') || 'Standard indoor ventilation'}

Provide a structured JSON response matching this EXACT schema:
{
  "personalizedRiskSummary": "A sharp, highly realistic 2-sentence health alert tailored specifically to the selected family members (kids/elderly/asthma) and current PM2.5 level in ${cityName}.",
  "recommendations": [
    {
      "id": "unique-slug-string",
      "category": "Must be exactly one of: 'Low-Emission Daily Routines', 'Indoor Air Quality Hacks', 'Sustainable Alternatives'",
      "title": "Clear action title",
      "actionStep": "Practical, low-cost Indian-context advice (mention local items like N95 masks, Metro, MERV-13, exhaust fans, brass lamps, induction stoves)",
      "directImpactExplanation": "A crystal-clear 1-sentence explanation of how this choice directly protects their lungs and cuts emissions",
      "cigarettesAvoidedPerWeek": 4.5,
      "pm25ReductionPercent": 25,
      "co2SavedKgPerMonth": 28,
      "rupeesSavedPerMonth": 1200
    }
  ]
}

CRITICAL RULES:
1. Return EXACTLY 6 recommendations: exactly 2 under 'Low-Emission Daily Routines', exactly 2 under 'Indoor Air Quality Hacks', and exactly 2 under 'Sustainable Alternatives'.
2. Realistic numbers for Indian cities:
   - cigarettesAvoidedPerWeek: float between 2.0 and 12.0 based on PM2.5=${currentPM25}
   - pm25ReductionPercent: integer between 15 and 45
   - co2SavedKgPerMonth: integer between 5 and 45
   - rupeesSavedPerMonth: integer between 400 and 3500 (savings on fuel, medicine, doctor visits, or electricity)
3. Return ONLY valid JSON with no markdown backticks.
`;

  try {
    const url = `${GEMINI_API_URL}?key=${apiKey}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: promptText }]
          }
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2
        }
      }),
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (!response.ok) {
      console.warn(`Gemini API returned status ${response.status}. Falling back to calibrated engine.`);
      return generateFallbackTwin({
        cityName,
        currentAQI,
        currentPM25,
        goldenWindowText,
        selectedMembers,
        selectedCommute,
        selectedHabits,
        isFallback: true
      });
    }

    const data = await response.json();
    const textOutput = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!textOutput) {
      throw new Error('Empty response from Gemini');
    }

    const cleanedJson = textOutput.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsed = JSON.parse(cleanedJson);

    if (parsed.recommendations && parsed.recommendations.length >= 6) {
      return {
        ...parsed,
        isAiGenerated: true,
        modelName: 'Gemini 2.5 Flash'
      };
    }

    throw new Error('Incomplete JSON schema returned');
  } catch (error) {
    console.warn('Gemini 2.5 Flash fetch failed, activating smart local fallback generator:', error);
    return generateFallbackTwin({
      cityName,
      currentAQI,
      currentPM25,
      goldenWindowText,
      selectedMembers,
      selectedCommute,
      selectedHabits,
      isFallback: true
    });
  }
}

/**
 * Intelligent City & Profile-Aware Fallback Generator
 */
export function generateFallbackTwin({
  cityName = 'Delhi NCR',
  currentAQI = 312,
  currentPM25 = 185,
  goldenWindowText = '01:00 PM – 04:00 PM',
  selectedMembers = ['kids', 'asthma'],
  selectedCommute = 'two_wheeler',
  selectedHabits = ['gas_stove', 'agarbatti'],
  isFallback = true
}) {
  const hasKids = selectedMembers.includes('kids');
  const hasElderly = selectedMembers.includes('elderly');
  const hasAsthma = selectedMembers.includes('asthma');

  let riskAlert = '';
  if (hasKids && hasAsthma) {
    riskAlert = `With ${cityName}'s PM2.5 standing at ${currentPM25} µg/m³, developing pediatric lungs and asthmatic airways face severe bronchospasm risks during calm-wind morning hours. Thermal inversion traps ground-level toxic particulates, making strict morning window latching and certified N95 transit shielding essential.`;
  } else if (hasElderly) {
    riskAlert = `In ${cityName} today (AQI ${currentAQI}), fine PM2.5 penetrates deep into elderly capillary beds, triggering arterial stiffness and cardiovascular stress. Shifting daily errands to the ${goldenWindowText} Golden Window cuts peak soot exposure by over 60%.`;
  } else if (hasKids) {
    riskAlert = `Children in ${cityName} breathe twice the particulate volume per kg of body weight in this ${currentPM25} µg/m³ air, risking alveolar irritation. Replacing early morning outdoor activity with afternoon indoor play during the Golden Window dramatically lowers their inflammatory lung burden.`;
  } else {
    riskAlert = `Ambient PM2.5 in ${cityName} (${currentPM25} µg/m³) exposes your household to heavy involuntary cigarette-equivalent particulate deposition every 24 hours. Adopting low-emission transit swaps and sleep chamber mechanical filtration will rapidly stabilize indoor lung stress.`;
  }

  const pmRatio = Math.max(0.6, Math.min(2.5, currentPM25 / 150));

  const recommendations = [
    {
      id: 'routine-metro-ev',
      category: 'Low-Emission Daily Routines',
      title: selectedCommute === 'two_wheeler'
        ? 'Swap 2-Wheeler Commute to Metro/EV + FFP2 Mask'
        : 'Transit Shield: Metro/Carpool 3 Days/Week with N95',
      actionStep: `Switch your primary commute to Metro or EV bus 3 days a week, and wear an ISI-certified FFP2/N95 respirator during roadside transit in ${cityName}.`,
      directImpactExplanation: 'Cuts direct inhalation of concentrated diesel tailpipe black carbon and tire micro-abrasives by 65%.',
      cigarettesAvoidedPerWeek: Number((5.8 * pmRatio).toFixed(1)),
      pm25ReductionPercent: 28,
      co2SavedKgPerMonth: 34,
      rupeesSavedPerMonth: 1850
    },
    {
      id: 'routine-golden-timing',
      category: 'Low-Emission Daily Routines',
      title: 'Shift Errands to Golden Clean-Air Window',
      actionStep: `Reschedule outdoor walks, grocery runs, and child outdoor activities strictly between ${goldenWindowText}, completely avoiding the 06:00 – 09:30 AM inversion peak.`,
      directImpactExplanation: 'Avoids breathing during the coldest boundary-layer hours when ground-level particulate mass is 2.2x denser.',
      cigarettesAvoidedPerWeek: Number((4.6 * pmRatio).toFixed(1)),
      pm25ReductionPercent: 32,
      co2SavedKgPerMonth: 8,
      rupeesSavedPerMonth: 650
    },
    {
      id: 'indoor-merv13-hack',
      category: 'Indoor Air Quality Hacks',
      title: 'DIY Box-Fan MERV-13 or Nighttime Bedroom HEPA',
      actionStep: 'Run a True-HEPA or DIY MERV-13 filter fan continuously on Level 2 in family bedrooms during the 8 sleep hours with door cracks sealed.',
      directImpactExplanation: 'Captures 99.97% of sub-micron aerosols while family members sleep, allowing respiratory epithelial tissue to heal without nocturnal bronchospasms.',
      cigarettesAvoidedPerWeek: Number((6.5 * pmRatio).toFixed(1)),
      pm25ReductionPercent: 44,
      co2SavedKgPerMonth: 12,
      rupeesSavedPerMonth: 1400
    },
    {
      id: 'indoor-kitchen-exhaust',
      category: 'Indoor Air Quality Hacks',
      title: 'Kitchen High-Velocity Cross-Exhaust Protocol',
      actionStep: 'Run a powerful exhaust fan for 15 minutes before, during, and 10 minutes after all gas cooking, keeping adjoining bedroom doors shut.',
      directImpactExplanation: 'Purges concentrated toxic nitrogen dioxide (NO2) and carbon monoxide plumes before they migrate into children’s sleeping quarters.',
      cigarettesAvoidedPerWeek: Number((3.9 * pmRatio).toFixed(1)),
      pm25ReductionPercent: 24,
      co2SavedKgPerMonth: 6,
      rupeesSavedPerMonth: 900
    },
    {
      id: 'sustainable-agarbatti-swap',
      category: 'Sustainable Alternatives',
      title: 'Transition Agarbatti/Dhoop to Brass Lamps or Camphor Diffusers',
      actionStep: 'Replace smoldering charcoal-based incense sticks with pure brass oil lamps (Diya) or ultrasonic essential oil diffusers in the pooja area.',
      directImpactExplanation: 'Stops intense indoor emission of carcinogenic polycyclic aromatic hydrocarbons (PAHs) that equal smoking 15–20 cigarettes per room.',
      cigarettesAvoidedPerWeek: Number((5.2 * pmRatio).toFixed(1)),
      pm25ReductionPercent: 35,
      co2SavedKgPerMonth: 10,
      rupeesSavedPerMonth: 850
    },
    {
      id: 'sustainable-induction-swap',
      category: 'Sustainable Alternatives',
      title: 'Single-Burner Portable Induction Cooktop Swap',
      actionStep: 'Switch 50% of routine boiling, tea, and pulse cooking from LPG flame to an energy-efficient 1800W induction cooktop plate.',
      directImpactExplanation: 'Eliminates open flame unvented combustion while saving on subsidized LPG cylinder refills and kitchen thermal heat.',
      cigarettesAvoidedPerWeek: Number((3.4 * pmRatio).toFixed(1)),
      pm25ReductionPercent: 20,
      co2SavedKgPerMonth: 22,
      rupeesSavedPerMonth: 1100
    }
  ];

  return {
    personalizedRiskSummary: riskAlert,
    recommendations,
    isAiGenerated: !isFallback,
    modelName: isFallback ? 'Calibrated Digital Twin Engine' : 'Gemini 2.5 Flash'
  };
}

/**
 * Module 6: 'Ask Vayu' Bilingual Voice & Chat Assistant integration
 * Sends question + local context to Gemini 2.5 Flash (under 80 words)
 */
export async function askVayuChat({
  question,
  cityName = 'Delhi NCR',
  currentAQI = 312,
  currentPM25 = 185,
  goldenWindowText = '01:00 PM – 04:00 PM',
  selectedMembers = ['kids', 'asthma']
}) {
  const apiKey = getGeminiApiKey();

  // If no API key, use intelligent bilingual fallback
  if (!apiKey) {
    return getAskVayuFallback(question, cityName, currentAQI, currentPM25, goldenWindowText);
  }

  const promptText = `
You are "Vayu", an empathetic bilingual (English + Hinglish) pulmonary and air quality digital twin advisor for Indian urban families.
Location: ${cityName}
Live US AQI: ${currentAQI}
Live PM2.5: ${currentPM25} µg/m³
Safest Golden Clean-Air Window: ${goldenWindowText}
Household Vulnerabilities: ${selectedMembers.join(', ')}

User asks: "${question}"

GUIDELINES:
1. Provide a direct, empathetic, and highly actionable reply in UNDER 80 WORDS.
2. If the user asks in Hindi/Hinglish, reply in natural conversational Hinglish. If in English, reply in clean clear English with Indian context (mention ISI N95, Golden Window, rolled towel hack, etc.).
3. Do not include markdown headers or bullet points longer than 2 lines. Keep it conversational so it sounds great when read aloud via text-to-speech.
`;

  try {
    const url = `${GEMINI_API_URL}?key=${apiKey}`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: promptText }] }],
        generationConfig: { temperature: 0.3 }
      }),
      signal: controller.signal
    });
    clearTimeout(timeout);

    if (!response.ok) {
      return getAskVayuFallback(question, cityName, currentAQI, currentPM25, goldenWindowText);
    }

    const data = await response.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (reply && reply.trim().length > 0) {
      return reply.trim();
    }
    return getAskVayuFallback(question, cityName, currentAQI, currentPM25, goldenWindowText);
  } catch (err) {
    console.warn('Gemini chat error, using smart fallback:', err);
    return getAskVayuFallback(question, cityName, currentAQI, currentPM25, goldenWindowText);
  }
}

export function getAskVayuFallback(question, cityName, currentAQI, currentPM25, goldenWindowText) {
  const q = question ? question.toLowerCase() : '';

  if (q.includes('bachhon') || q.includes('park') || q.includes('kid') || q.includes('child')) {
    return `Aaj ${cityName} mein AQI ${currentAQI} hai, isliye subah 11 baje se pehle bachhon ko park bilkul mat bhejiye. Cold inversion ke karan zameen ke paas toxic PM2.5 sabse zyada hota hai. Agar khelna hai toh Golden Window (${goldenWindowText}) ke beech 20-30 minute ke liye bhejein, aur ISI-marked N95 mask zaroor pehnayein.`;
  }

  if (q.includes('mask') || q.includes('hack') || q.includes('indoor') || q.includes('purifier')) {
    return `Best low-cost hack: Normal kapde ka mask winter smog mein sirf 15% protect karta hai; hamesha ISI certified N95/FFP2 use karein. Ghar ke liye, bedroom ki khidki ke neeche geela sooti tauliya (damp rolled towel) laga dein aur khana banate waqt kitchen ka exhaust 15 minute continuous chalayein.`;
  }

  if (q.includes('elderly') || q.includes('asthma') || q.includes('bujurg') || q.includes('dada')) {
    return `For elderly members with asthma in ${cityName} today, avoid morning walks before 10:30 AM as cold soot triggers rapid bronchospasms. Keep rescue inhalers at bedside, run a bedroom HEPA filter on Level 2, and use saline warm water gargles every evening to clear deposited particulates.`;
  }

  return `In ${cityName} today with PM2.5 at ${currentPM25} µg/m³, seal all windows during morning inversion hours. Plan any outdoor movements strictly during the Golden Window (${goldenWindowText}). Ensure high-risk family members wear certified N95 respirators outdoors and stay hydrated to clear inhaled aerosols.`;
}
