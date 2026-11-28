import React from 'react';
import { 
  MapPin, 
  Wind, 
  Thermometer, 
  Droplets, 
  AlertTriangle, 
  Sparkles, 
  Check, 
  Baby, 
  HeartPulse, 
  Activity, 
  ShieldCheck, 
  Car, 
  Bus, 
  Home, 
  Footprints,
  ChevronDown,
  Info
} from 'lucide-react';
import { CITIES_DATA, VULNERABILITY_OPTIONS, COMMUTE_OPTIONS } from '../data/airQualityData';

export default function UserProfileCard({
  selectedCity,
  onCityChange,
  vulnerabilities,
  onToggleVulnerability,
  selectedCommute,
  onCommuteChange,
  onGeneratePlan,
  isGenerating
}) {
  // Map icons for vulnerabilities
  const renderVulnerabilityIcon = (iconName, className) => {
    switch (iconName) {
      case 'Baby':
        return <Baby className={className} />;
      case 'HeartPulse':
        return <HeartPulse className={className} />;
      case 'Activity':
        return <Activity className={className} />;
      case 'ShieldCheck':
        return <ShieldCheck className={className} />;
      default:
        return <ShieldCheck className={className} />;
    }
  };

  // Map icons for commute
  const renderCommuteIcon = (iconName, className) => {
    switch (iconName) {
      case 'Car':
        return <Car className={className} />;
      case 'Bus':
        return <Bus className={className} />;
      case 'Home':
        return <Home className={className} />;
      case 'Footprints':
        return <Footprints className={className} />;
      default:
        return <Car className={className} />;
    }
  };

  // Check if AQI is high to apply amber or red accents
  const isHighAlert = selectedCity.aqi >= 200;
  const isSevereAlert = selectedCity.aqi >= 300;

  return (
    <section className="relative overflow-hidden rounded-2xl glass-card border border-emerald-500/20 shadow-2xl p-5 sm:p-7 text-white">
      {/* Decorative ambient glow */}
      <div 
        className={`absolute -top-24 -right-24 w-80 h-80 rounded-full blur-3xl pointer-events-none opacity-20 transition-all duration-700 ${
          isSevereAlert 
            ? 'bg-red-500' 
            : isHighAlert 
            ? 'bg-amber-500' 
            : 'bg-emerald-500'
        }`}
      />

      {/* Card Header & City Dropdown */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-emerald-500/15">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            Profile & Exposure Calibration
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            Personal Environmental Setup
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/70 mt-1">
            Configure your location, household members, and transit mode for precision smog guidance.
          </p>
        </div>

        {/* City Selector Dropdown */}
        <div className="min-w-[220px]">
          <label htmlFor="city-select" className="block text-[11px] uppercase tracking-wider text-emerald-300/80 font-bold mb-1.5 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            Selected Urban Hub
          </label>
          <div className="relative">
            <select
              id="city-select"
              value={selectedCity.id}
              onChange={(e) => {
                const found = CITIES_DATA.find((c) => c.id === e.target.value);
                if (found) onCityChange(found);
              }}
              className="w-full appearance-none bg-emerald-950/80 hover:bg-emerald-900/60 border border-emerald-400/30 rounded-xl px-4 py-2.5 pr-10 text-sm font-semibold text-white focus:outline-none focus:ring-2 focus:ring-emerald-400/50 shadow-inner cursor-pointer transition-colors"
            >
              {CITIES_DATA.map((city) => (
                <option key={city.id} value={city.id} className="bg-[#0D2818] text-white py-1">
                  {city.name} ({city.state}) — AQI {city.aqi}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400/70 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Live Realistic Winter Smog & Pollutant Stats Banner */}
      <div className="my-6 p-4 sm:p-5 rounded-xl bg-black/30 border border-emerald-500/20 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold tracking-wider uppercase text-emerald-300/80">
              Live Station Feed:
            </span>
            <span className="text-xs font-medium text-emerald-100/90 truncate max-w-[280px] sm:max-w-md">
              {selectedCity.station}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 font-mono">
              Winter Smog Inversion Active
            </span>
          </div>
        </div>

        {/* Primary Metric Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center sm:text-left">
          {/* AQI Display */}
          <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/15">
            <div className="text-[11px] font-semibold text-emerald-300/70 uppercase">
              Current AQI
            </div>
            <div className="flex items-baseline gap-1.5 mt-1">
              <span className={`text-2xl sm:text-3xl font-black font-mono ${
                isSevereAlert ? 'text-red-400' : isHighAlert ? 'text-amber-400' : 'text-emerald-400'
              }`}>
                {selectedCity.aqi}
              </span>
              <span className="text-[11px] font-bold text-slate-300 uppercase">
                {selectedCity.category}
              </span>
            </div>
            <div className="text-[10px] text-emerald-200/60 mt-0.5">
              CPCB National Standard
            </div>
          </div>

          {/* Primary Pollutant (PM2.5 / PM10) */}
          <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/15">
            <div className="text-[11px] font-semibold text-emerald-300/70 uppercase flex items-center justify-center sm:justify-start gap-1">
              Primary Pollutant
              <span className="px-1.5 py-0.2 rounded text-[10px] bg-red-500/20 text-red-300 border border-red-500/30 font-bold">
                {selectedCity.primaryPollutant}
              </span>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl sm:text-2xl font-black font-mono text-white">
                {selectedCity.primaryPollutant === 'PM2.5' ? selectedCity.pm25 : selectedCity.pm10}
              </span>
              <span className="text-xs text-slate-400 font-mono">µg/m³</span>
            </div>
            <div className="text-[10px] text-amber-300/80 font-medium mt-0.5">
              {selectedCity.primaryPollutant === 'PM2.5' 
                ? `${Math.round(selectedCity.pm25 / 15)}x WHO 24h limit` 
                : `${Math.round(selectedCity.pm10 / 45)}x WHO 24h limit`}
            </div>
          </div>

          {/* Meteorological Vector */}
          <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/15">
            <div className="text-[11px] font-semibold text-emerald-300/70 uppercase">
              Micro-Climate
            </div>
            <div className="flex items-center gap-2 mt-1.5 text-xs text-white font-medium">
              <span className="flex items-center gap-1 font-mono">
                <Thermometer className="w-3.5 h-3.5 text-emerald-400" />
                {selectedCity.temp}
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1 font-mono">
                <Droplets className="w-3.5 h-3.5 text-cyan-400" />
                {selectedCity.humidity}
              </span>
            </div>
            <div className="text-[10px] text-emerald-200/60 mt-0.5 flex items-center gap-1">
              <Wind className="w-3 h-3 text-emerald-400" />
              {selectedCity.windSpeed}
            </div>
          </div>

          {/* Safe Window */}
          <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-500/15">
            <div className="text-[11px] font-semibold text-emerald-300/70 uppercase">
              Optimal Smog Window
            </div>
            <div className="text-xs font-bold text-emerald-200 mt-1 line-clamp-2">
              {selectedCity.safeWindow}
            </div>
            <div className="text-[10px] text-emerald-300/70 mt-0.5">
              Nocturnal inversion dissipates
            </div>
          </div>
        </div>

        {/* Ambient alert strip */}
        <div className={`mt-3.5 pt-3 border-t border-emerald-500/15 flex items-start gap-2.5 text-xs ${
          isSevereAlert ? 'text-red-300' : isHighAlert ? 'text-amber-200' : 'text-emerald-200'
        }`}>
          <AlertTriangle className={`w-4 h-4 flex-shrink-0 mt-0.5 ${
            isSevereAlert ? 'text-red-400' : isHighAlert ? 'text-amber-400' : 'text-emerald-400'
          }`} />
          <div className="leading-relaxed">
            <span className="font-semibold">{selectedCity.prominentSource}: </span>
            <span className="opacity-90">{selectedCity.healthAlert}</span>
          </div>
        </div>
      </div>

      {/* Household Vulnerability Pills (Multi-Select) */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-emerald-200/90 flex items-center gap-1.5">
            Household Vulnerability Factors
            <span className="text-[11px] lowercase text-emerald-300/60 font-normal">
              (Multi-select all that apply)
            </span>
          </label>
          <span className="text-[11px] font-mono text-emerald-300/70 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
            {vulnerabilities.length} selected
          </span>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-2.5">
          {VULNERABILITY_OPTIONS.map((item) => {
            const isSelected = vulnerabilities.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleVulnerability(item.id)}
                className={`flex flex-col text-left p-3 rounded-xl border transition-all duration-200 ${
                  isSelected
                    ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-glow-emerald'
                    : 'bg-emerald-950/40 border-emerald-500/15 text-slate-300 hover:bg-emerald-900/30 hover:border-emerald-500/30'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className={item.color}>
                      {renderVulnerabilityIcon(item.icon, "w-4 h-4")}
                    </span>
                    <span className="text-xs font-bold">{item.label}</span>
                  </div>
                  <div
                    className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors ${
                      isSelected
                        ? 'bg-emerald-400 border-emerald-300 text-emerald-950'
                        : 'border-white/20'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
                <p className="text-[11px] text-emerald-100/60 leading-tight">
                  {item.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Commute & Lifestyle Selector */}
      <div className="mb-7">
        <div className="flex items-center justify-between mb-2.5">
          <label className="text-xs font-bold uppercase tracking-wider text-emerald-200/90">
            Primary Commute & Daily Lifestyle
          </label>
          <span className="text-[11px] text-emerald-300/60">
            Determines particulate exposure dosage
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {COMMUTE_OPTIONS.map((commute) => {
            const isSelected = selectedCommute === commute.id;
            return (
              <button
                key={commute.id}
                type="button"
                onClick={() => onCommuteChange(commute.id)}
                className={`relative flex flex-col p-3 rounded-xl border text-left transition-all duration-200 ${
                  isSelected
                    ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-glow-emerald scale-[1.01]'
                    : 'bg-emerald-950/40 border-emerald-500/15 text-slate-300 hover:bg-emerald-900/30 hover:border-emerald-500/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-emerald-400/20 text-emerald-300' : 'bg-black/30 text-emerald-400'}`}>
                    {renderCommuteIcon(commute.icon, "w-4 h-4")}
                  </div>
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                    commute.badge === 'Critical Hazard'
                      ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                      : commute.badge === 'High Exposure'
                      ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                      : commute.badge === 'Moderate-High'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}>
                    {commute.badge}
                  </span>
                </div>

                <div className="font-bold text-xs text-white mb-0.5">
                  {commute.title}
                </div>
                <div className="text-[11px] text-emerald-100/60 leading-tight">
                  {commute.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Glowing CTA Button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onGeneratePlan}
          disabled={isGenerating}
          className="relative group w-full overflow-hidden rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 p-[1.5px] focus:outline-none focus:ring-4 focus:ring-emerald-400/30 shadow-glow-emerald transition-all duration-300 hover:shadow-2xl hover:scale-[1.005] active:scale-[0.995]"
        >
          {/* Glowing sheen backdrop */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-teal-300 opacity-0 group-hover:opacity-100 transition-opacity blur-md"></div>
          
          <div className="relative flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-gradient-to-r from-[#0E351F] via-[#124227] to-[#0E351F] group-hover:from-[#113E25] group-hover:to-[#13492B] transition-colors">
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-emerald-300 border-t-transparent rounded-full animate-spin"></div>
                <span className="font-bold text-sm sm:text-base text-emerald-100 tracking-wide">
                  Synthesizing Micro-Smog Advisory...
                </span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-emerald-300 group-hover:rotate-12 transition-transform duration-300" />
                <span className="font-extrabold text-sm sm:text-base text-white tracking-wide uppercase">
                  Generate Personalized Action Plan
                </span>
                <span className="hidden sm:inline-block text-xs font-semibold px-2 py-0.5 rounded bg-emerald-400/20 text-emerald-200 border border-emerald-400/30">
                  AI Tailored
                </span>
              </>
            )}
          </div>
        </button>

        <p className="text-center text-[11px] text-emerald-200/50 mt-2.5">
          Synthesizes CPCB real-time particulate indices, WHO guidelines & tailored household physiology.
        </p>
      </div>
    </section>
  );
}
