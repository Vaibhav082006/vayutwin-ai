import React, { useState } from 'react';
import { 
  Bot, 
  Sparkles, 
  ShieldAlert, 
  Clock, 
  Wind, 
  Home, 
  AlertOctagon, 
  CheckCircle2, 
  Layers, 
  Eye, 
  ArrowRight,
  Flame,
  Zap,
  BellRing
} from 'lucide-react';

export default function AIDashboardPlaceholder({
  hasGenerated,
  selectedCity,
  vulnerabilities,
  selectedCommute,
  onGeneratePlan
}) {
  // Allow toggling between generated and clean placeholder view for demonstration
  const [viewOverride, setViewOverride] = useState(null);
  const showGenerated = viewOverride !== null ? viewOverride : hasGenerated;

  // Commute specific advice text
  const getCommuteAdvice = (commuteId, aqi) => {
    switch (commuteId) {
      case 'car_bike':
        return {
          title: 'Car & 2-Wheeler Shield Protocol',
          primary: 'Switch car HVAC strictly to "Cabin Recirculation" mode before entering flyovers.',
          secondary: 'If riding a two-wheeler, cloth or surgical masks offer <15% protection against sub-micron PM2.5. Mandate an ISI-certified FFP2 or N95 mask with a silicone nose-seal.',
          riskLevel: aqi > 300 ? 'Severe Inhalation Hazard' : 'Moderate Inhalation Risk'
        };
      case 'public_transit':
        return {
          title: 'Public Transit & Metro Protocol',
          primary: 'Underground metro platforms suffer high brake-dust particulate spikes (PM2.5 > 250 µg/m³).',
          secondary: 'Do not remove N95 respirator while standing on platform draught corridors. Keep commute shifts between 11:30 AM and 04:00 PM if flexible.',
          riskLevel: 'Platform Brake Dust Hazard'
        };
      case 'wfh':
        return {
          title: 'Work From Home Indoor Micro-Climate Protocol',
          primary: 'Indoor PM2.5 levels typically reach 60-70% of outdoor smog unless positive pressure HEPA is run.',
          secondary: 'Run HEPA purifiers on "High" in the home office. Crack cross-ventilation windows for ONLY 15 minutes between 01:30 PM – 03:30 PM to flush toxic indoor CO2 without trapping cold nocturnal smog.',
          riskLevel: 'Optimal Control Environment'
        };
      case 'outdoor_exercise':
        return {
          title: 'CRITICAL ALERT: Suspend Outdoor Cardio',
          primary: 'Morning aerobic exercise increases minute ventilation volume by 400–600%, pulling deep PM2.5 into alveolar sacs.',
          secondary: 'Move all running/cycling indoors or postpone to 02:00 PM – 04:00 PM. Never perform strenuous outdoor breathing during early morning fog.',
          riskLevel: 'Extreme Alveolar Deposition'
        };
      default:
        return {
          title: 'Standard Commute Advisory',
          primary: 'Limit exposure near high-density traffic junctions during inversion peaks.',
          secondary: 'Ensure face seal on mask is airtight.',
          riskLevel: 'Standard Advisory'
        };
    }
  };

  const commuteAdvice = getCommuteAdvice(selectedCommute, selectedCity.aqi);

  return (
    <section id="ai-dashboard" className="rounded-2xl glass-card border border-emerald-500/20 shadow-2xl p-5 sm:p-7 text-white transition-all duration-300">
      {/* Section Header with View State Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-emerald-500/15">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400/20 to-teal-600/30 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                AI Smog Action Plan & Mitigation Dashboard
              </h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold ${
                showGenerated 
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                  : 'bg-white/10 text-slate-300 border border-white/15'
              }`}>
                {showGenerated ? 'Active Synthesis' : 'Placeholder View'}
              </span>
            </div>
            <p className="text-xs text-emerald-100/70">
              {showGenerated 
                ? `Dynamic bio-protection protocol generated for ${selectedCity.name}` 
                : 'Clean AI dashboard placeholder ready for profile synthesis'}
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
            Generated Plan
          </button>
        </div>
      </div>

      {/* RENDER CLEAN PLACEHOLDER VIEW */}
      {!showGenerated ? (
        <div className="pt-6">
          {/* Subtle Ambient Placeholder Banner */}
          <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-emerald-950/40 via-[#0D2818]/60 to-black/40 border border-emerald-500/15 p-6 sm:p-8 text-center mb-6">
            <div className="max-w-md mx-auto flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 flex items-center justify-center text-emerald-300 mb-3.5 shadow-glow-emerald animate-pulse-subtle">
                <Sparkles className="w-6 h-6 text-emerald-400" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-1.5">
                AI Smog Engine Standby
              </h4>
              <p className="text-xs sm:text-sm text-emerald-200/70 leading-relaxed mb-4">
                The AI Dashboard synthesizes localized inversion boundary heights, hourly particulate curves, and vulnerability thresholds once generated.
              </p>
              <button
                type="button"
                onClick={onGeneratePlan}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition-all shadow-glow-emerald"
              >
                <span>Trigger Profile Synthesis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Skeleton / Preview Module Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Module 1 Placeholder */}
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Clock className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-emerald-100/90">Ventilation Windows</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">Preview</span>
              </div>
              <div className="space-y-2 pt-1">
                <div className="h-2.5 bg-emerald-900/30 rounded w-3/4 animate-pulse"></div>
                <div className="h-2 bg-emerald-900/20 rounded w-full"></div>
                <div className="h-2 bg-emerald-900/20 rounded w-5/6"></div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/20 border border-white/5 text-[11px] text-emerald-200/50">
                Calculates safe afternoon thermal windows to purge indoor CO2 without inhaling trapped winter particulate smog.
              </div>
            </div>

            {/* Module 2 Placeholder */}
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Home className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-emerald-100/90">HEPA Purifier Staging</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">Preview</span>
              </div>
              <div className="space-y-2 pt-1">
                <div className="h-2.5 bg-emerald-900/30 rounded w-2/3 animate-pulse"></div>
                <div className="h-2 bg-emerald-900/20 rounded w-full"></div>
                <div className="h-2 bg-emerald-900/20 rounded w-4/5"></div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/20 border border-white/5 text-[11px] text-emerald-200/50">
                Determines CADR (Clean Air Delivery Rate) airflow speed and door-crack seal requirements by room square footage.
              </div>
            </div>

            {/* Module 3 Placeholder */}
            <div className="p-4 rounded-xl bg-emerald-950/30 border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <ShieldAlert className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-emerald-100/90">Vulnerability Protocols</span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400">Preview</span>
              </div>
              <div className="space-y-2 pt-1">
                <div className="h-2.5 bg-emerald-900/30 rounded w-4/5 animate-pulse"></div>
                <div className="h-2 bg-emerald-900/20 rounded w-full"></div>
                <div className="h-2 bg-emerald-900/20 rounded w-3/4"></div>
              </div>
              <div className="p-2.5 rounded-lg bg-black/20 border border-white/5 text-[11px] text-emerald-200/50">
                Activates pediatric alveoli defense, geriatric arterial protection, or bronchial spasm prevention steps.
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* RENDER ACTIVATED PERSONALIZED AI PLAN */
        <div className="pt-6 space-y-5 animate-fade-in">
          {/* Executive Action Banner */}
          <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-r from-red-950/40 via-emerald-950/40 to-black/40 border border-red-500/30 shadow-glow-red flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 mt-0.5">
                <AlertOctagon className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono uppercase tracking-wider text-red-400">
                    Tier 4 Smog Defense Protocol
                  </span>
                  <span className="text-[10px] px-2 py-0.2 rounded bg-red-500/30 text-white font-bold">
                    Active Advisory
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                  Critical Inversion Trap in {selectedCity.name} (AQI {selectedCity.aqi})
                </h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  Thermal inversion is preventing aerosol dispersion. Ground-level PM2.5 concentration is currently{' '}
                  <span className="text-red-300 font-bold">{selectedCity.pm25} µg/m³</span>. Immediate bio-defense measures recommended below.
                </p>
              </div>
            </div>
          </div>

          {/* Action Grid: 3 Key Action Modules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Card 1: Ventilation & Window Window */}
            <div className="p-4 sm:p-5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300/80 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-emerald-400" />
                    Window Ventilation
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                    Controlled Flush
                  </span>
                </div>
                <div className="text-sm font-bold text-white mb-1">
                  Safe Window: {selectedCity.safeWindow}
                </div>
                <p className="text-xs text-emerald-100/70 leading-relaxed mb-3">
                  Open south-facing windows for <strong>max 20 minutes</strong> during peak midday solar radiation when the boundary layer rises.
                </p>
              </div>
              <div className="p-2.5 rounded-lg bg-black/40 border border-red-500/20 text-[11px] text-red-300">
                <strong>Strict Lockdown:</strong> Keep all windows latched between 06:00 AM – 10:30 AM and 07:00 PM – 11:00 PM.
              </div>
            </div>

            {/* Card 2: Commute Specific Guidance */}
            <div className="p-4 sm:p-5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300/80 flex items-center gap-1.5">
                    <Wind className="w-4 h-4 text-emerald-400" />
                    Commute Shield
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold">
                    {commuteAdvice.riskLevel}
                  </span>
                </div>
                <div className="text-sm font-bold text-white mb-1">
                  {commuteAdvice.title}
                </div>
                <p className="text-xs text-emerald-100/70 leading-relaxed mb-2">
                  {commuteAdvice.primary}
                </p>
              </div>
              <p className="text-[11px] text-slate-300 bg-black/40 p-2.5 rounded-lg border border-white/5">
                {commuteAdvice.secondary}
              </p>
            </div>

            {/* Card 3: Air Purifier & Micro-Environment */}
            <div className="p-4 sm:p-5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300/80 flex items-center gap-1.5">
                    <Home className="w-4 h-4 text-emerald-400" />
                    HEPA Stage Cadence
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                    Clean CADR Plan
                  </span>
                </div>
                <div className="text-sm font-bold text-white mb-1">
                  Continuous Bedroom Purifier Mode
                </div>
                <p className="text-xs text-emerald-100/70 leading-relaxed mb-3">
                  Run True-HEPA (H13) at Level 2 speed continuously. Place unit 1.5 meters away from walls and at breathing height, not floor level.
                </p>
              </div>
              <div className="text-[11px] text-emerald-200/80 bg-emerald-950/60 p-2.5 rounded-lg border border-emerald-500/20">
                Target indoor PM2.5: <span className="font-bold text-emerald-300">&lt; 25 µg/m³</span> (Estimated 92% filtration efficiency).
              </div>
            </div>
          </div>

          {/* Household Vulnerabilities Tailored Protocols */}
          <div className="p-4 sm:p-5 rounded-xl bg-black/30 border border-emerald-500/20">
            <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-300/90 mb-3 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
              Tailored Vulnerability Action Directives ({vulnerabilities.length} active)
            </h5>

            {vulnerabilities.length === 0 ? (
              <p className="text-xs text-slate-400 italic">
                No vulnerable groups selected. General healthy adult guidelines apply.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {vulnerabilities.includes('kids') && (
                  <div className="p-3 rounded-lg bg-amber-950/30 border border-amber-500/30 text-xs">
                    <div className="font-bold text-amber-300 flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-amber-400" />
                      Pediatric Respiratory Advisory: Kids at Home
                    </div>
                    <p className="text-slate-300 leading-relaxed text-[11px]">
                      Children inhale twice the air volume per kg of body weight. Suspend outdoor physical education before 11:30 AM. Ensure child-size certified N95 masks without air leak gaps.
                    </p>
                  </div>
                )}

                {vulnerabilities.includes('elderly') && (
                  <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-500/30 text-xs">
                    <div className="font-bold text-rose-300 flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-rose-400" />
                      Geriatric Cardiovascular Warning: 60+ Years
                    </div>
                    <p className="text-slate-300 leading-relaxed text-[11px]">
                      Micro PM2.5 enters bloodstream triggering arterial vasoconstriction. Cancel morning park walks until AQI drops under 200. Monitor resting blood pressure twice daily.
                    </p>
                  </div>
                )}

                {vulnerabilities.includes('asthma') && (
                  <div className="p-3 rounded-lg bg-red-950/30 border border-red-500/30 text-xs">
                    <div className="font-bold text-red-300 flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-red-400" />
                      Hypersensitive Bronchial Protocol: Asthma & Allergies
                    </div>
                    <p className="text-slate-300 leading-relaxed text-[11px]">
                      High SO2 and PM2.5 can provoke sudden bronchospasms. Keep fast-acting rescue inhalers accessible. Practice evening saline nasal lavage to clear accumulated soot particles.
                    </p>
                  </div>
                )}

                {vulnerabilities.includes('healthy') && (
                  <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/30 text-xs">
                    <div className="font-bold text-emerald-300 flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      General Adult Baseline Defense
                    </div>
                    <p className="text-slate-300 leading-relaxed text-[11px]">
                      Avoid vigorous exercise during calm wind morning hours. Stay well-hydrated to support mucosal clearance of tracheobronchial soot deposits.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
