import React from 'react';
import { Shield, Radio, Info, Activity, KeyRound, Sparkles, Zap } from 'lucide-react';

export default function Header({ 
  currentAQI, 
  cityName, 
  aqiCategory, 
  onOpenInfoModal,
  onOpenAIKeyModal,
  hasGeminiKey,
  isLiveApi,
  onInstantDemo
}) {
  const getBadgeStyle = (categoryName) => {
    switch (categoryName) {
      case 'Severe':
      case 'Hazardous':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40 shadow-glow-red';
      case 'Very Poor':
        return 'bg-red-500/20 text-red-300 border-red-500/40 shadow-glow-red';
      case 'Poor':
      case 'Moderate':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-glow-amber';
      case 'Satisfactory':
      case 'Good':
      default:
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-glow-emerald';
    }
  };

  const categoryName = aqiCategory?.name || 'Very Poor';

  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#071A12]/90 border-b border-emerald-500/20 transition-all duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
        {/* Logo & Tagline */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 via-teal-500/30 to-emerald-700/40 border border-emerald-400/40 text-emerald-300 shadow-glow-emerald">
            <Activity className="w-5 h-5 text-emerald-400" />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping opacity-75"></span>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-100 via-emerald-200 to-teal-300 bg-clip-text text-transparent">
                VayuTwin AI
              </span>
              <span className="text-[10px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-emerald-950/90 border border-emerald-400/30 text-emerald-300 hidden sm:inline-block">
                LUNG DIGITAL TWIN
              </span>
            </div>
            <p className="text-[11px] text-emerald-200/60 font-medium hidden xs:block">
              Urban Air Quality &amp; Lung Exposure Digital Twin
            </p>
          </div>
        </div>

        {/* Right Nav: AQI Pill, AI Key Button & Info */}
        <div className="flex items-center gap-2">
          {/* Live Simulated / Real API AQI Pill Badge */}
          <div
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs sm:text-sm font-semibold transition-all duration-300 ${getBadgeStyle(
              categoryName
            )}`}
            title={`Telemetry for ${cityName}`}
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  categoryName === 'Severe' || categoryName === 'Very Poor' || categoryName === 'Hazardous'
                    ? 'bg-red-400'
                    : categoryName === 'Moderate' || categoryName === 'Poor'
                    ? 'bg-amber-400'
                    : 'bg-emerald-400'
                }`}
              ></span>
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${
                  categoryName === 'Severe' || categoryName === 'Very Poor' || categoryName === 'Hazardous'
                    ? 'bg-red-500'
                    : categoryName === 'Moderate' || categoryName === 'Poor'
                    ? 'bg-amber-500'
                    : 'bg-emerald-500'
                }`}
              ></span>
            </span>

            <span className="font-mono tracking-tight font-black">
              AQI {currentAQI}
            </span>
            <span className="text-white/40 text-xs hidden xs:inline">•</span>
            <span className="hidden xs:inline font-bold">
              {categoryName}
            </span>
            <span className="text-[10px] font-mono opacity-80 border-l border-white/20 pl-1.5 hidden md:inline">
              {cityName}
            </span>
          </div>

          {/* ⚡ Instant Demo Button */}
          {onInstantDemo && (
            <button
              type="button"
              onClick={onInstantDemo}
              className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer bg-amber-500/15 hover:bg-amber-500/25 border-amber-400/40 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.15)] hover:shadow-[0_0_20px_rgba(251,191,36,0.3)]"
              title="Auto-load a high-smog winter scenario with full AI plan — judges demo ready!"
            >
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xs:inline">Instant Demo</span>
            </button>
          )}

          {/* Clean, Sleek AI Key Button */}
          <button
            type="button"
            onClick={onOpenAIKeyModal}
            className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
              hasGeminiKey
                ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200 shadow-glow-emerald'
                : 'bg-emerald-950/60 hover:bg-emerald-900/80 border-emerald-500/30 text-emerald-300'
            }`}
            title="Configure Gemini 2.5 Flash API Key"
          >
            <KeyRound className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden xs:inline">AI Key</span>
            <span
              className={`w-2 h-2 rounded-full ${
                hasGeminiKey ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'
              }`}
              title={hasGeminiKey ? 'Live Gemini 2.5 Flash Key Active' : 'Intelligent Fallback Active'}
            />
          </button>

          {/* Quick Info Modal Trigger */}
          <button
            onClick={onOpenInfoModal}
            className="p-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/25 text-emerald-300 hover:text-white transition-colors cursor-pointer"
            title="Digital Twin & Berkeley Earth Model Information"
            aria-label="Air Quality Information"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
