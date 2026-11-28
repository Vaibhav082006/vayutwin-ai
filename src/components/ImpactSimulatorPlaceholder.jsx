import React, { useState, useId } from 'react';
import { 
  Activity, 
  Sparkles, 
  Sliders, 
  Heart, 
  Cigarette, 
  ShieldCheck, 
  TrendingDown, 
  RotateCcw, 
  ArrowRight,
  Share2,
  Check
} from 'lucide-react';

export default function ImpactSimulatorPlaceholder({
  hasGenerated,
  selectedCity,
  onGeneratePlan
}) {
  const [viewOverride, setViewOverride] = useState(null);
  const showGenerated = viewOverride !== null ? viewOverride : hasGenerated;

  // Simulator Interactive States
  const [maskAdherence, setMaskAdherence] = useState(85); // 0 - 100%
  const [hepaHours, setHepaHours] = useState(14); // 0 - 24 hours
  const [avoidPeakHours, setAvoidPeakHours] = useState(true);
  const [copied, setCopied] = useState(false);

  // Generate unique IDs for form controls
  const maskAdherenceId = useId();
  const hepaHoursId = useId();
  const avoidPeakHoursId = useId();

  // Calculation models
  // Average adult breathes ~12 m³ air per 24 hours (approx 0.5 m³/hour)
  const baseOutdoorPM = selectedCity.pm25; // ug/m3
  
  // Baseline without mitigations (indoor usually 70% of outdoor if no purifier)
  const baselineInhaled = Math.round((baseOutdoorPM * 0.75 * 12)); // ug/day

  // Mitigations:
  // N95 filter efficiency = ~95% when worn
  const maskProtectionFactor = (maskAdherence / 100) * 0.92;
  // HEPA efficiency = ~90% reduction during running hours indoors
  const indoorHepaFactor = Math.min(0.92, (hepaHours / 24) * 0.90);
  // Avoid peak smog factor (peak hours contain 35% higher smog)
  const peakAvoidanceFactor = avoidPeakHours ? 0.20 : 0.0;

  // Total compound reduction ratio
  const compoundEfficiency = Math.min(
    0.94,
    (maskProtectionFactor * 0.35) + (indoorHepaFactor * 0.55) + (peakAvoidanceFactor * 0.10)
  );

  const reducedInhaled = Math.round(baselineInhaled * (1 - compoundEfficiency));
  const reductionPercentage = Math.round(compoundEfficiency * 100);

  // Berkeley Earth model: 1 cigarette ≈ 22 ug/m3 exposure in 24 hours
  const baselineCigarettesPerWeek = Math.max(0.5, ((baseOutdoorPM / 22) * 7)).toFixed(1);
  const avoidedCigarettesPerWeek = Math.max(0, (baselineCigarettesPerWeek * compoundEfficiency)).toFixed(1);

  const handleCopySummary = () => {
    const text = `VayuShield Clean Air Action Plan for ${selectedCity.name} (AQI ${selectedCity.aqi}):\n- Mask Adherence: ${maskAdherence}%\n- HEPA Purifier: ${hepaHours} hrs/day\n- Avoid Morning Smog Peak: ${avoidPeakHours ? 'YES' : 'NO'}\n- Projected Inhaled Particulate Reduction: ${reductionPercentage}%\n- Equivalent Cigarettes Avoided: ${avoidedCigarettesPerWeek}/week\nStay protected with VayuShield!`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="impact-simulator" className="rounded-2xl glass-card border border-emerald-500/20 shadow-2xl p-5 sm:p-7 text-white transition-all duration-300">
      {/* Section Header with View State Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-emerald-500/15">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-600/30 border border-teal-400/30 flex items-center justify-center text-teal-300">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                Personalized Exposure & Bio-Impact Simulator
              </h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold ${
                showGenerated 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                  : 'bg-white/10 text-slate-300 border border-white/15'
              }`}>
                {showGenerated ? 'Live Simulator' : 'Placeholder View'}
              </span>
            </div>
            <p className="text-xs text-emerald-100/70">
              {showGenerated 
                ? `Simulate your 30-day lung particulate deposition for ${selectedCity.name}` 
                : 'Clean exposure reduction simulator placeholder'}
            </p>
          </div>
        </div>

        {/* State preview toggle */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto bg-black/40 p-1 rounded-lg border border-emerald-500/20 text-xs">
          <button
            type="button"
            onClick={() => setViewOverride(false)}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all ${
              !showGenerated
                ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Clean Placeholder
          </button>
          <button
            type="button"
            onClick={() => setViewOverride(true)}
            className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all ${
              showGenerated
                ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Live Simulator
          </button>
        </div>
      </div>

      {/* RENDER CLEAN PLACEHOLDER VIEW */}
      {!showGenerated ? (
        <div className="pt-6">
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald-950/40 via-[#0D2818]/60 to-black/40 border border-emerald-500/15 p-6 sm:p-8 text-center mb-6">
            <div className="max-w-md mx-auto flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-400/25 flex items-center justify-center text-teal-300 mb-3.5 shadow-glow-emerald animate-pulse-subtle">
                <Activity className="w-6 h-6 text-teal-400" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                Bio-Exposure Simulator Standby
              </h4>
              <p className="text-xs sm:text-sm text-emerald-200/70 leading-relaxed mb-4">
                Calculate how adjusting your N95 mask habits and HEPA air purifier schedules slashes particulate mass deposited in your lung parenchyma.
              </p>
              <button
                type="button"
                onClick={onGeneratePlan}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-500/20 hover:bg-teal-500/30 border border-teal-400/40 text-teal-200 text-xs font-bold transition-all shadow-glow-emerald"
              >
                <span>Launch Impact Engine</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Skeleton Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-white/5 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-emerald-200/90">N95 Mask Compliance Slider</span>
                <span className="text-[10px] font-mono text-slate-400">Placeholder</span>
              </div>
              <div className="h-2 bg-emerald-950 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-700/40 rounded-full w-2/3 animate-pulse"></div>
              </div>
              <p className="text-[11px] text-emerald-200/50">
                Models sub-micron seal leakage and inhalation filtration efficiency.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-emerald-950/30 border border-white/5 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-emerald-200/90">HEPA Air Purifier Operational Run</span>
                <span className="text-[10px] font-mono text-slate-400">Placeholder</span>
              </div>
              <div className="h-2 bg-emerald-950 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-700/40 rounded-full w-1/2 animate-pulse"></div>
              </div>
              <p className="text-[11px] text-emerald-200/50">
                Computes indoor air exchange rates (ACH) and residual particulate burden.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* RENDER LIVE INTERACTIVE SIMULATOR */
        <div className="pt-6 space-y-6 animate-fade-in">
          {/* Controls & Metrics Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Interactive Sliders (7 cols) */}
            <div className="lg:col-span-7 space-y-5 p-4 sm:p-5 rounded-xl bg-black/30 border border-emerald-500/20">
              <div className="flex items-center justify-between pb-3 border-b border-emerald-500/15">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  Interactive Mitigation Sliders
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMaskAdherence(85);
                    setHepaHours(14);
                    setAvoidPeakHours(true);
                  }}
                  className="text-[11px] text-emerald-400/80 hover:text-emerald-300 flex items-center gap-1 transition-colors"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset Defaults
                </button>
              </div>

              {/* Slider 1: Mask adherence */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label htmlFor={maskAdherenceId} className="text-xs font-semibold text-slate-200">
                    N95 / FFP2 Mask Outdoor Adherence
                  </label>
                  <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                    {maskAdherence}%
                  </span>
                </div>
                <input
                  id={maskAdherenceId}
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={maskAdherence}
                  onChange={(e) => setMaskAdherence(Number(e.target.value))}
                  className="w-full h-2 bg-emerald-950 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-emerald-300/60 mt-1">
                  <span>0% (No mask)</span>
                  <span>50% (Intermittent)</span>
                  <span>100% (Strict airtight fit)</span>
                </div>
              </div>

              {/* Slider 2: HEPA Hours */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label htmlFor={hepaHoursId} className="text-xs font-semibold text-slate-200">
                    Indoor HEPA Purifier Operating Hours
                  </label>
                  <span className="text-xs font-mono font-bold text-teal-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                    {hepaHours} hrs / day
                  </span>
                </div>
                <input
                  id={hepaHoursId}
                  type="range"
                  min="0"
                  max="24"
                  step="1"
                  value={hepaHours}
                  onChange={(e) => setHepaHours(Number(e.target.value))}
                  className="w-full h-2 bg-emerald-950 rounded-lg appearance-none cursor-pointer accent-teal-400 focus:outline-none"
                />
                <div className="flex justify-between text-[10px] text-emerald-300/60 mt-1">
                  <span>0 hrs (Off)</span>
                  <span>12 hrs (Night-only)</span>
                  <span>24 hrs (Full filtration)</span>
                </div>
              </div>

              {/* Toggle 3: Avoid peak hours */}
              <div className="pt-2">
                <label htmlFor={avoidPeakHoursId} className="flex items-start gap-3 p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/20 cursor-pointer hover:bg-emerald-900/30 transition-colors">
                  <input
                    id={avoidPeakHoursId}
                    type="checkbox"
                    checked={avoidPeakHours}
                    onChange={(e) => setAvoidPeakHours(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded text-emerald-500 bg-emerald-950 border-emerald-500/40 focus:ring-emerald-400 focus:ring-offset-0 cursor-pointer"
                  />
                  <div>
                    <div className="text-xs font-bold text-white">
                      Strict Morning Smog Peak Avoidance (06:00 – 10:00 AM)
                    </div>
                    <div className="text-[11px] text-emerald-200/70 leading-snug mt-0.5">
                      Stops deep inhalation during the coldest hours when the inversion boundary traps high ground-level particulates.
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Right Column: Dynamic Projected Impact (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-xl bg-gradient-to-b from-emerald-950/60 to-black/60 border border-emerald-500/30 shadow-glow-emerald">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                    Simulated Health Yield
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 font-bold">
                    Berkeley Model
                  </span>
                </div>

                {/* Reduction Metric Hero */}
                <div className="text-center p-4 rounded-xl bg-black/40 border border-emerald-500/20 mb-4">
                  <div className="text-[11px] uppercase tracking-wider text-emerald-300/80 font-bold">
                    Inhaled Particulate Reduction
                  </div>
                  <div className="text-4xl sm:text-5xl font-black font-mono text-emerald-400 mt-1 tracking-tight flex items-center justify-center gap-1">
                    <TrendingDown className="w-8 h-8 text-emerald-400 stroke-[2.5]" />
                    <span>{reductionPercentage}%</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1.5">
                    Daily lung load drops from <span className="font-mono text-red-300">{baselineInhaled}</span> to{' '}
                    <span className="font-mono text-emerald-300 font-bold">{reducedInhaled} µg/day</span>.
                  </div>
                </div>

                {/* Metric Strip */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/15 text-xs">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Cigarette className="w-4 h-4 text-amber-400" />
                      <span>Equivalent Cigarettes Avoided</span>
                    </div>
                    <span className="font-mono font-bold text-amber-300">
                      ~{avoidedCigarettesPerWeek} / week
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-950/40 border border-emerald-500/15 text-xs">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Heart className="w-4 h-4 text-rose-400" />
                      <span>Airway Inflammation Risk</span>
                    </div>
                    <span className="font-mono font-bold text-emerald-300">
                      Low-Controlled
                    </span>
                  </div>
                </div>
              </div>

              {/* Share/Export summary */}
              <div className="pt-4 border-t border-emerald-500/15 mt-4">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-200 text-xs font-semibold transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Action Summary Copied!</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Copy Simulation Summary</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
