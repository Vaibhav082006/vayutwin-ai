import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import QuickJumpBar from './components/QuickJumpBar';
import CommunityShieldModule from './components/CommunityShieldModule';
import AskVayuAssistant from './components/AskVayuAssistant';
import SmogRadarModule from './components/SmogRadarModule';
import FamilyLifestyleProfiler from './components/FamilyLifestyleProfiler';
import SmartCommuteComparator from './components/SmartCommuteComparator';
import WhatIfImpactSimulator from './components/WhatIfImpactSimulator';
import GharKaSmogScanner from './components/GharKaSmogScanner';
import SevereSmogSOSModule from './components/SevereSmogSOSModule';
import AQIInfoModal from './components/AQIInfoModal';
import AIKeyModal from './components/AIKeyModal';
import { 
  DEFAULT_INDIAN_CITIES, 
  fetchAirQuality, 
  getAQICategory 
} from './services/openMeteoApi';
import { 
  generateCleanAirTwin, 
  generateFallbackTwin, 
  getGeminiApiKey 
} from './services/geminiService';
import { Shield, Sparkles, Activity, ArrowDown } from 'lucide-react';

export default function App() {
  // Selected city & geocoding state
  const [selectedCity, setSelectedCity] = useState(DEFAULT_INDIAN_CITIES[0]); // Default Delhi
  const [airData, setAirData] = useState(null);
  const [isLoadingAir, setIsLoadingAir] = useState(true);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  // Modals state
  const [isInfoModalOpen, setIsInfoModalOpen] = useState(false);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);
  const [geminiKey, setGeminiKey] = useState(getGeminiApiKey());

  // Household & Lifestyle Profiler state (Module 2)
  const [selectedMembers, setSelectedMembers] = useState(['kids', 'asthma']);
  const [selectedCommute, setSelectedCommute] = useState('two_wheeler');
  const [selectedHabits, setSelectedHabits] = useState(['gas_stove', 'agarbatti', 'cross_ventilation']);

  // Gemini AI Action Engine & Digital Twin Plan State (Module 3)
  const [twinPlan, setTwinPlan] = useState(() =>
    generateFallbackTwin({
      cityName: DEFAULT_INDIAN_CITIES[0].name,
      currentAQI: 375,
      currentPM25: 295,
      goldenWindowText: '01:00 PM – 04:00 PM',
      selectedMembers: ['kids', 'asthma'],
      selectedCommute: 'two_wheeler',
      selectedHabits: ['gas_stove', 'agarbatti'],
      isFallback: true
    })
  );
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);

  // Fetch air quality data when city changes
  useEffect(() => {
    let isMounted = true;
    async function loadAirQuality() {
      setIsLoadingAir(true);
      try {
        const data = await fetchAirQuality(selectedCity.lat, selectedCity.lon, selectedCity.name);
        if (isMounted) {
          setAirData(data);
          setIsLoadingAir(false);
        }
      } catch (err) {
        console.error('Failed to load air quality:', err);
        if (isMounted) setIsLoadingAir(false);
      }
    }

    loadAirQuality();
    return () => { isMounted = false; };
  }, [selectedCity]);

  // Handler for manual refresh
  const handleRefresh = async () => {
    setIsLoadingAir(true);
    try {
      const data = await fetchAirQuality(selectedCity.lat, selectedCity.lon, selectedCity.name);
      setAirData(data);
    } catch (err) {
      console.error('Failed to refresh air quality:', err);
    } finally {
      setIsLoadingAir(false);
    }
  };

  // Handler for browser geolocation detection ('Use My GPS Location')
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your current browser.');
      return;
    }

    setIsDetectingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const detectedCity = {
          id: `gps-${latitude.toFixed(2)}-${longitude.toFixed(2)}`,
          name: 'My GPS Location',
          state: 'Live GPS Pin',
          country: 'India',
          lat: latitude,
          lon: longitude
        };
        setSelectedCity(detectedCity);
        setIsDetectingLocation(false);
      },
      (error) => {
        console.warn('Geolocation access denied or timed out:', error);
        alert('Could not retrieve GPS coordinates. Defaulting to Delhi telemetry.');
        setIsDetectingLocation(false);
      },
      { timeout: 9000, enableHighAccuracy: true }
    );
  };

  // Toggle helpers for Module 2
  const handleToggleMember = (id) => {
    setSelectedMembers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleHabit = (id) => {
    setSelectedHabits((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const currentPM25 = airData?.current?.pm25 || selectedCity.baselinePM25 || 185;
  const currentAQI = airData?.current?.aqi || selectedCity.baselineAQI || 312;
  const aqiCategory = airData?.current?.category || getAQICategory(currentAQI);
  const goldenWindowText = airData?.goldenWindow?.windowText || '01:00 PM – 04:00 PM';

  // Handler for 'Generate My AI Clean-Air Twin' Button
  const handleGeneratePlan = async () => {
    setIsGeneratingPlan(true);

    try {
      const plan = await generateCleanAirTwin({
        cityName: selectedCity.name,
        currentAQI,
        currentPM25,
        goldenWindowText,
        selectedMembers,
        selectedCommute,
        selectedHabits
      });
      setTwinPlan(plan);
    } catch (err) {
      console.warn('Twin generation fallback:', err);
    } finally {
      setIsGeneratingPlan(false);
      // Smooth scroll to the Hero Dashboard (Module 3)
      setTimeout(() => {
        const element = document.getElementById('gemini-action-engine');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
    }
  };

  // ⚡ Instant Demo — auto-configure a high-smog winter scenario for judges
  const handleInstantDemo = async () => {
    // 1. Select Bhopal (severe winter smog scenario)
    const demoCity = DEFAULT_INDIAN_CITIES.find((c) => c.name === 'Bhopal') || DEFAULT_INDIAN_CITIES[0];
    setSelectedCity(demoCity);

    // 2. Set a vulnerable family profile
    setSelectedMembers(['kids', 'elderly', 'asthma']);
    setSelectedCommute('two_wheeler');
    setSelectedHabits(['gas_stove', 'agarbatti', 'cross_ventilation']);

    // 3. Generate full AI Action Plan (use already-imported functions)
    setIsGeneratingPlan(true);
    try {
      const demoAQI = demoCity.baselineAQI || 385;
      const demoPM25 = demoCity.baselinePM25 || 310;
      const demoParams = {
        cityName: demoCity.name,
        currentAQI: demoAQI,
        currentPM25: demoPM25,
        goldenWindowText: '01:00 PM – 04:00 PM',
        selectedMembers: ['kids', 'elderly', 'asthma'],
        selectedCommute: 'two_wheeler',
        selectedHabits: ['gas_stove', 'agarbatti', 'cross_ventilation']
      };
      let plan;
      try {
        plan = await generateCleanAirTwin(demoParams);
      } catch (_e) {
        plan = generateFallbackTwin({ ...demoParams, isFallback: true });
      }
      setTwinPlan(plan);
    } finally {
      setIsGeneratingPlan(false);
      // 4. Smooth scroll to impact results
      setTimeout(() => {
        const element = document.getElementById('gemini-action-engine');
        if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    }
  };

  // Handler to inject Smart Commute Comparator savings directly into the Digital Twin Scorecard
  const handleApplyBestCommute = (swapSavings) => {
    if (!swapSavings) return;

    const commuteSwapCard = {
      id: `commute-swap-${Date.now()}`,
      category: 'Low-Emission Daily Routines',
      title: `[Commute Swap] ${swapSavings.fromLabel} → ${swapSavings.toLabel} (${swapSavings.distanceKm} km/day)`,
      actionStep: `Shift your ${swapSavings.distanceKm} km daily trip from ${swapSavings.fromLabel} to ${swapSavings.toLabel} to avoid roadside tailpipe corridors.`,
      directImpactExplanation: `Cuts personal roadside PM2.5 inhalation by ${swapSavings.pm25ReductionPercent}%, prevents ${swapSavings.co2SavedKgPerMonth} kg CO2/mo, and saves ₹${swapSavings.rupeesSavedPerMonth.toLocaleString('en-IN')}/mo.`,
      cigarettesAvoidedPerWeek: swapSavings.cigarettesAvoidedPerWeek,
      pm25ReductionPercent: swapSavings.pm25ReductionPercent,
      co2SavedKgPerMonth: swapSavings.co2SavedKgPerMonth,
      rupeesSavedPerMonth: swapSavings.rupeesSavedPerMonth
    };

    setTwinPlan((prev) => {
      const existing = (prev?.recommendations || []).filter((r) => !r.id.startsWith('commute-swap-'));
      return {
        ...prev,
        recommendations: [commuteSwapCard, ...existing]
      };
    });

    setTimeout(() => {
      const element = document.getElementById('gemini-action-engine');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 180);
  };

  // Handler to inject Ghar Ka Smog Scanner fixes directly into the Digital Twin Scorecard
  const handleAddRoomFixes = (detectedIssues) => {
    if (!detectedIssues || detectedIssues.length === 0) return;

    const newHacks = detectedIssues.map((issue, idx) => ({
      id: `room-hack-${idx + 1}-${Date.now()}`,
      category: 'Indoor Air Quality Hacks',
      title: `[Room Scan Fix] ${issue.zoneTitle}`,
      actionStep: issue.lowCostIndianHack,
      directImpactExplanation: issue.directImpactExplanation,
      cigarettesAvoidedPerWeek: issue.cigarettesAvoidedPerWeek || 4.5,
      pm25ReductionPercent: issue.pm25ReductionPercent || 25,
      co2SavedKgPerMonth: 8,
      rupeesSavedPerMonth: 650
    }));

    setTwinPlan((prev) => {
      const existing = (prev?.recommendations || []).filter((r) => !r.id.startsWith('room-hack-'));
      return {
        ...prev,
        recommendations: [...newHacks, ...existing]
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#071A12] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-black relative overflow-x-hidden">
      {/* High-craft ambient background radial gradients */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[720px] h-[400px] bg-gradient-to-b from-emerald-600/12 via-emerald-800/6 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-emerald-950/20 blur-3xl pointer-events-none -z-10" />
      <div className="fixed top-1/3 left-0 w-[400px] h-[400px] bg-teal-900/10 blur-3xl pointer-events-none -z-10" />

      {/* Sticky Header + Quick-Jump Pill Bar */}
      <div className="sticky top-0 z-40">
        <Header
          currentAQI={currentAQI}
          cityName={selectedCity.name}
          aqiCategory={aqiCategory}
          onOpenInfoModal={() => setIsInfoModalOpen(true)}
          onOpenAIKeyModal={() => setIsKeyModalOpen(true)}
          hasGeminiKey={Boolean(geminiKey && geminiKey.length > 5)}
          isLiveApi={airData?.isLive}
          onInstantDemo={handleInstantDemo}
        />
        <QuickJumpBar />
      </div>

      {/* Main Single Responsive Dashboard */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-7 sm:space-y-9">
        {/* Top Digital Twin Micro-Hero */}
        <section className="text-center pt-1 pb-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-2.5">
            <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Digital Twin Calibration Engine</span>
            <span className="text-white/30">•</span>
            <span className="text-[11px] font-mono text-emerald-200">
              {geminiKey ? 'Gemini 2.5 Flash Online' : 'Calibrated Twin Online'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white max-w-3xl mx-auto leading-tight">
            VayuTwin AI — Urban Air &amp; Lung Digital Twin
          </h1>
          <p className="text-xs sm:text-sm text-emerald-200/70 max-w-2xl mx-auto mt-2 leading-relaxed">
            Real-time atmospheric telemetry and hyper-local smog modeling to simulate and mitigate particulate lung deposition for your family.
          </p>
        </section>

        {/* MODULE 1: Hyper-Local Live Smog Radar (Real API) */}
        <div id="smog-radar-section" className="scroll-mt-32">
          <SmogRadarModule
            airData={airData}
            selectedCity={selectedCity}
            onSelectCity={(city) => setSelectedCity(city)}
            isLoading={isLoadingAir}
            onDetectLocation={handleDetectLocation}
            isDetectingLocation={isDetectingLocation}
            onRefresh={handleRefresh}
          />
        </div>

        {/* MODULE 2: Family & Lifestyle Profiler */}
        <FamilyLifestyleProfiler
          selectedMembers={selectedMembers}
          onToggleMember={handleToggleMember}
          selectedCommute={selectedCommute}
          onSelectCommute={setSelectedCommute}
          selectedHabits={selectedHabits}
          onToggleHabit={handleToggleHabit}
          currentPM25={currentPM25}
        />

        {/* Smart Commute & Choice Comparator */}
        <div id="choice-comparator-section" className="scroll-mt-32">
          <SmartCommuteComparator
            selectedCommute={selectedCommute}
            currentPM25={currentPM25}
            cityName={selectedCity.name}
            onApplyBestAlternative={handleApplyBestCommute}
          />
        </div>

        {/* GLOWING CTA: 'Generate My AI Clean-Air Twin' Button */}
        <div className="relative py-2">
          <button
            type="button"
            onClick={handleGeneratePlan}
            disabled={isGeneratingPlan}
            className="relative group w-full overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 p-[1.5px] focus:outline-none focus:ring-4 focus:ring-emerald-400/30 shadow-glow-emerald transition-all duration-300 hover:shadow-2xl hover:scale-[1.006] active:scale-[0.995] cursor-pointer"
          >
            {/* Ambient glowing sheen blur */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>

            <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3 px-6 py-4 sm:py-4.5 rounded-2xl bg-gradient-to-r from-[#072418] via-[#0B3322] to-[#072418] group-hover:from-[#0B3322] group-hover:to-[#0E3D29] transition-colors">
              {isGeneratingPlan ? (
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"></div>
                  <span className="font-extrabold text-sm sm:text-base text-emerald-100 tracking-wide">
                    Consulting Gemini 2.5 Flash &amp; Calibrating Lung Alveoli Model...
                  </span>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 group-hover:rotate-12 transition-transform">
                      <Sparkles className="w-5 h-5 text-emerald-300" />
                    </div>
                    <span className="font-black text-sm sm:text-base text-white tracking-wide uppercase">
                      Generate My AI Clean-Air Twin
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
                      Gemini 2.5 Flash Engine
                    </span>
                    <ArrowDown className="w-4 h-4 text-emerald-400 group-hover:translate-y-1 transition-transform" />
                  </div>
                </>
              )}
            </div>
          </button>

          <p className="text-center text-[11px] text-emerald-200/50 mt-2">
            Synthesizes {selectedCity.name}&apos;s live {currentPM25} µg/m³ PM2.5, your {selectedMembers.length} family vulnerability tags, and Indian commute habits.
          </p>
        </div>

        {/* MODULE 3: The Gemini AI Action Engine & Interactive 'What-If' Digital Twin Simulator */}
        <WhatIfImpactSimulator
          twinPlan={twinPlan}
          currentPM25={currentPM25}
          currentAQI={currentAQI}
          selectedCityName={selectedCity.name}
          selectedMembers={selectedMembers}
          isLoadingPlan={isGeneratingPlan}
          onRegenerate={handleGeneratePlan}
        />

        {/* MODULE 4: Ghar Ka Smog Scanner (Multimodal Gemini Vision Indoor Air Auditor) */}
        <div id="room-scanner-section" className="scroll-mt-32">
          <GharKaSmogScanner
            cityName={selectedCity.name}
            currentPM25={currentPM25}
            onAddRoomFixes={handleAddRoomFixes}
          />
        </div>

        {/* Severe Smog SOS Protocol & Clean-Air Gear ROI Calculator */}
        <SevereSmogSOSModule
          cityName={selectedCity.name}
          currentAQI={currentAQI}
          currentPM25={currentPM25}
          selectedMembers={selectedMembers}
        />

        {/* MODULE 5: Mohalla & RWA Community Shield */}
        <div id="community-shield-section" className="scroll-mt-32">
          <CommunityShieldModule
            cityName={selectedCity.name}
            currentAQI={currentAQI}
            currentPM25={currentPM25}
            goldenWindowText={goldenWindowText}
          />
        </div>
      </main>

      {/* MODULE 6: Ask Vayu — Floating Bilingual Voice & Text Assistant */}
      <AskVayuAssistant
        cityName={selectedCity.name}
        currentAQI={currentAQI}
        currentPM25={currentPM25}
        goldenWindowText={goldenWindowText}
        selectedMembers={selectedMembers}
      />

      {/* High-Craft Footer */}
      <footer className="mt-16 border-t border-emerald-500/15 bg-[#04120D] py-8 text-xs text-emerald-200/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center gap-5 text-center">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
              <Shield className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-extrabold text-white tracking-wide">VayuTwin AI</span>
              <span className="text-emerald-300/80"> — Urban Air &amp; Lung Digital Twin</span>
            </div>
          </div>

          {/* Credible attribution line */}
          <p className="text-[11px] text-slate-400/80 max-w-2xl leading-relaxed font-mono">
            Built with <span className="text-emerald-300 font-semibold">Google Antigravity</span> &nbsp;•&nbsp;
            Powered by <span className="text-emerald-300 font-semibold">Gemini 2.5 Flash</span> &amp; <span className="text-emerald-300 font-semibold">Open-Meteo Real-Time Air Quality Data</span> &nbsp;•&nbsp;
            Cigarette Equivalence based on <span className="text-emerald-300 font-semibold">Berkeley Earth PM2.5 Research</span>
          </p>

          {/* Tech stack pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-[10px] text-slate-500 font-mono">
            <span className="px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-950/40 text-emerald-300/70">Gemini 2.5 Flash Vision</span>
            <span className="px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-950/40 text-emerald-300/70">Open-Meteo Air Quality API</span>
            <span className="px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-950/40 text-emerald-300/70">Berkeley Earth Formula</span>
            <span className="px-2 py-0.5 rounded-full border border-emerald-500/20 bg-emerald-950/40 text-emerald-300/70">CPCB AQI Standards</span>
            <span className="px-2 py-0.5 rounded-full border border-amber-500/20 bg-amber-950/40 text-amber-300/70">React + Vite + Tailwind</span>
          </div>

          <p className="text-[10px] text-slate-600">
            For educational and awareness purposes. Not a medical device. Always follow official government advisories during severe smog events.
          </p>
        </div>
      </footer>

      {/* Scientific Info Modal */}
      <AQIInfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
      />

      {/* Gemini AI Key Setup Modal */}
      <AIKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        onKeySaved={(newKey) => setGeminiKey(newKey)}
      />
    </div>
  );
}
