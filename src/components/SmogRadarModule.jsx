import React, { useState, useEffect, useRef } from 'react';
import { 
  Radio, 
  MapPin, 
  Search, 
  LocateFixed, 
  Sparkles, 
  Cigarette, 
  Sun, 
  Clock, 
  AlertTriangle, 
  Wind, 
  X,
  TrendingDown,
  RefreshCw,
  Info,
  CheckCircle2,
  ShieldAlert
} from 'lucide-react';
import { searchCities, DEFAULT_INDIAN_CITIES } from '../services/openMeteoApi';

export default function SmogRadarModule({
  airData,
  selectedCity,
  onSelectCity,
  isLoading,
  onDetectLocation,
  isDetectingLocation,
  onRefresh
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedHourIndex, setSelectedHourIndex] = useState(null);
  const searchTimeoutRef = useRef(null);
  const dropdownRef = useRef(null);

  // Debounced geocoding search
  useEffect(() => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);

    searchTimeoutRef.current = setTimeout(async () => {
      const results = await searchCities(searchQuery);
      setSearchResults(results);
      setIsSearching(false);
      setShowDropdown(true);
    }, 350);

    return () => clearTimeout(searchTimeoutRef.current);
  }, [searchQuery]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const current = airData?.current || {
    aqi: 312,
    category: { name: 'Very Poor', color: '#EF4444', badgeBg: 'bg-red-500/20 text-red-300 border-red-500/30' },
    pm25: 185.0,
    pm10: 275.0,
    no2: 48.0,
    cigarettesDay: '8.4',
    cigarettesWeek: '58.8'
  };

  const goldenWindow = airData?.goldenWindow || {
    windowText: '01:00 PM – 04:00 PM',
    avgPM25: 52,
    avgAQI: 135,
    savingPercent: 65,
    startIndex: 13,
    endIndex: 15,
    peakHourSummary: 'Peak smog danger window: 06:00 AM – 09:00 AM',
    description: 'Solar heating temporarily scatters the nocturnal boundary layer inversion.'
  };

  const hoursList = airData?.next24Hours || [];
  const activeHour = selectedHourIndex !== null && hoursList[selectedHourIndex] 
    ? hoursList[selectedHourIndex] 
    : hoursList[0] || null;

  return (
    <section className="relative overflow-hidden rounded-2xl glass-card border border-emerald-500/25 p-5 sm:p-7 text-white shadow-2xl">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Module Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-emerald-500/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-2">
            <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Module 1: Hyper-Local Live Smog Radar</span>
            <span className="text-white/30">•</span>
            <span className="text-[11px] font-mono text-emerald-200">
              {airData?.isLive ? 'Open-Meteo Real API' : 'Calibrated Winter Smog Baseline'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
            Hyper-Local Live Smog Radar
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/70 mt-0.5">
            Real-time telemetry, 24-hour diurnal inversion curve, and automated clean-air window detection.
          </p>
        </div>

        {/* 'Use My GPS Location' Button & Refresh */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={onDetectLocation}
            disabled={isDetectingLocation}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600/30 to-teal-600/30 hover:from-emerald-600/40 hover:to-teal-600/40 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition-all shadow-glow-emerald disabled:opacity-60 cursor-pointer"
            title="Fetch real-time coordinates using your device GPS"
          >
            <LocateFixed className={`w-4 h-4 text-emerald-400 ${isDetectingLocation ? 'animate-spin' : ''}`} />
            <span>{isDetectingLocation ? 'Pinpointing GPS...' : 'Use My GPS Location'}</span>
          </button>

          {onRefresh && (
            <button
              type="button"
              onClick={onRefresh}
              className="p-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/25 text-emerald-300 hover:text-white transition-colors"
              title="Refresh API telemetry"
              aria-label="Refresh telemetry"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-emerald-400' : ''}`} />
            </button>
          )}
        </div>
      </div>

      {/* City Search Bar & The 6 Required Quick City Chips */}
      <div className="pt-5 pb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Live Search Input with Geocoding autocomplete */}
          <div className="relative flex-1" ref={dropdownRef}>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-400/70" />
              <input
                type="text"
                placeholder="Search any Indian city, town or pin code (e.g., Delhi, Bhopal, Noida, Pune)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => {
                  if (searchResults.length > 0) setShowDropdown(true);
                }}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-white placeholder-emerald-200/40 focus:ring-2 focus:ring-emerald-400/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              {isSearching && (
                <div className="absolute right-9 top-1/2 -translate-y-1/2 w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
              )}
            </div>

            {/* Geocoding Dropdown Suggestions */}
            {showDropdown && searchResults.length > 0 && (
              <div className="absolute z-30 left-0 right-0 mt-1.5 py-1.5 rounded-xl bg-[#071A12]/95 border border-emerald-400/30 shadow-2xl backdrop-blur-xl max-h-60 overflow-y-auto">
                {searchResults.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => {
                      onSelectCity(city);
                      setSearchQuery('');
                      setShowDropdown(false);
                    }}
                    className="w-full px-4 py-2 text-left flex items-center justify-between hover:bg-emerald-900/40 transition-colors text-xs text-slate-200 cursor-pointer"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="font-bold text-white">{city.name}</span>
                      <span className="text-emerald-200/60">({city.state})</span>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400/80">
                      {city.lat.toFixed(2)}°, {city.lon.toFixed(2)}°
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick City Chips (Delhi, Bhopal, Mumbai, Bengaluru, Lucknow, Kolkata) */}
        <div className="flex items-center gap-2 mt-3.5 overflow-x-auto pb-1 timeline-scroll">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/60 whitespace-nowrap mr-1">
            Quick Cities:
          </span>
          {DEFAULT_INDIAN_CITIES.map((city) => {
            const isSelected = selectedCity?.name?.toLowerCase() === city.name.toLowerCase();
            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  onSelectCity(city);
                  setSearchQuery('');
                  setShowDropdown(false);
                }}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-500/25 border border-emerald-400 text-emerald-100 shadow-glow-emerald scale-[1.03]'
                    : 'bg-emerald-950/60 border border-emerald-500/20 text-slate-300 hover:border-emerald-400/40 hover:text-white'
                }`}
              >
                {city.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* SKELETON LOADING STATE */}
      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/10 h-36 flex flex-col justify-between">
                <div className="h-4 bg-emerald-900/40 rounded w-1/2"></div>
                <div className="h-8 bg-emerald-900/50 rounded w-3/4"></div>
                <div className="h-3 bg-emerald-900/30 rounded w-2/3"></div>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/10 h-44">
            <div className="h-4 bg-emerald-900/40 rounded w-1/3 mb-4"></div>
            <div className="h-24 bg-emerald-900/20 rounded-lg"></div>
          </div>
        </div>
      ) : (
        /* LIVE DATA METRICS DISPLAY */
        <div>
          {/* Primary 4 Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {/* Card 1: Live US AQI */}
            <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300/80">
                  Live US AQI
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${current.category?.badgeBg || 'bg-red-500/20 text-red-300 border-red-500/30'}`}>
                  {current.category?.name || 'Very Poor'}
                </span>
              </div>

              <div className="flex items-baseline gap-2 my-1">
                <span className="text-3xl sm:text-4xl font-black font-mono tracking-tight text-white">
                  {current.aqi}
                </span>
                <span className="text-xs text-slate-400 font-medium">AQI Index</span>
              </div>

              <div className="text-[11px] text-emerald-200/70 pt-2 border-t border-white/5 flex items-center justify-between">
                <span className="font-semibold text-white truncate max-w-[170px]">
                  {selectedCity?.name || 'Current Hub'}
                </span>
                <span className="text-[10px] font-mono opacity-80">
                  {airData?.isLive ? '✓ Real-Time' : 'Offline Baseline'}
                </span>
              </div>
            </div>

            {/* Card 2: PM2.5 in ug/m3 & Pollutants */}
            <div className="p-4 rounded-xl bg-black/40 border border-emerald-500/20 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300/80">
                  Fine Particulates
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30 text-emerald-300">
                  PM2.5 / PM10
                </span>
              </div>

              <div className="my-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl sm:text-3xl font-black font-mono text-white">
                    {current.pm25}
                  </span>
                  <span className="text-xs font-bold text-slate-300">µg/m³ PM2.5</span>
                </div>
                <div className="text-xs text-slate-400 font-mono mt-0.5">
                  PM10: {current.pm10} µg/m³ | NO2: {current.no2} µg/m³
                </div>
              </div>

              <div className="text-[11px] text-amber-300/90 pt-2 border-t border-white/5 flex items-center gap-1 font-medium">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                <span>{Math.round(current.pm25 / 15)}x WHO 24h Threshold</span>
              </div>
            </div>

            {/* Card 3: BOLD Daily Cigarette Equivalent Badge */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/40 via-[#181C10]/60 to-black/60 border border-amber-500/40 flex flex-col justify-between shadow-glow-amber">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Cigarette className="w-4 h-4 text-amber-400" />
                  Daily Cigarette Equivalent
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-200 border border-amber-500/30 font-bold">
                  Berkeley Formula
                </span>
              </div>

              <div className="my-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl sm:text-4xl font-black font-mono text-amber-400 tracking-tight">
                    {current.cigarettesDay}
                  </span>
                  <span className="text-xs font-bold text-slate-100 uppercase">
                    Cigarettes / Day
                  </span>
                </div>
                <div className="text-xs text-amber-200/90 font-mono mt-0.5 font-semibold">
                  ~{current.cigarettesWeek} cigarettes / week inhaled
                </div>
              </div>

              <div className="text-[10px] text-slate-300 pt-2 border-t border-amber-500/20 leading-tight">
                Calculated via <code>((PM2.5 / 22).toFixed(1))</code>: 22 µg/m³ PM2.5 = 1 smoked cigarette.
              </div>
            </div>

            {/* Card 4: Golden Clean-Air Window Callout */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-950/50 via-[#0D2E20]/70 to-black/60 border border-emerald-400/40 flex flex-col justify-between shadow-glow-emerald">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <Sun className="w-4 h-4 text-emerald-400" />
                  Golden Clean-Air Window
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-400/25 text-emerald-200 border border-emerald-400/40">
                  -{goldenWindow.savingPercent}% Smog
                </span>
              </div>

              <div className="my-1">
                <div className="text-lg sm:text-xl font-black text-white flex items-center gap-1.5 font-mono">
                  <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <span>{goldenWindow.windowText}</span>
                </div>
                <div className="text-xs text-emerald-200 font-medium mt-0.5">
                  PM2.5 drops to <strong className="text-white font-mono">{goldenWindow.avgPM25} µg/m³</strong>
                </div>
              </div>

              <div className="text-[10px] text-emerald-200/80 pt-2 border-t border-emerald-500/20 leading-tight">
                Safest 3-hour window today. Open windows for 15-20 min ventilation or schedule transit.
              </div>
            </div>
          </div>

          {/* VISUAL 24-HOUR GOLDEN CLEAN-AIR WINDOW TIMELINE BAR */}
          <div className="p-4 sm:p-5 rounded-xl bg-black/40 border border-emerald-500/20">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                  24-Hour Smog Inversion &amp; Golden Window Timeline
                </span>
                <span className="text-[11px] text-slate-400">
                  (Hourly forecast today)
                </span>
              </div>

              {/* Legend: Golden Window vs Peak Danger Hours */}
              <div className="flex items-center gap-3 text-[11px] text-slate-300">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-glow-emerald"></span>
                  <span className="text-emerald-300 font-semibold">Golden Window</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span>Moderate/Poor</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-600"></span>
                  <span className="text-red-300 font-semibold">Peak Danger Smog</span>
                </span>
              </div>
            </div>

            {/* Peak Smog Danger Warning Banner */}
            <div className="mb-3 p-2.5 rounded-lg bg-red-950/30 border border-red-500/25 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-red-300">
                <ShieldAlert className="w-4 h-4 text-red-400 flex-shrink-0" />
                <span>
                  <strong>{goldenWindow.peakHourSummary}:</strong> Cold nocturnal inversion boundary traps particulate exhaust near breathing level.
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold text-red-200 bg-red-500/20 px-2 py-0.5 rounded border border-red-500/30 hidden sm:inline">
                Keep Windows Sealed
              </span>
            </div>

            {/* Visual Timeline Bars */}
            <div className="relative pt-3 pb-2">
              <div className="flex items-end gap-1.5 overflow-x-auto pb-2 timeline-scroll">
                {hoursList.map((hour, idx) => {
                  const isGolden = idx >= goldenWindow.startIndex && idx <= goldenWindow.endIndex;
                  const isSelected = selectedHourIndex === idx;

                  // Color coding:
                  // Golden window = emerald
                  // Peak danger = red/rose
                  // Moderate = amber
                  let barColor = 'bg-emerald-500';
                  if (hour.isPeakDanger) {
                    barColor = 'bg-rose-600 shadow-glow-red';
                  } else if (hour.isModerateDanger) {
                    barColor = 'bg-amber-400';
                  } else if (isGolden) {
                    barColor = 'bg-emerald-400 shadow-glow-emerald';
                  }

                  // Height scaling (min 22px, max 84px)
                  const heightPx = Math.min(84, Math.max(22, Math.round((hour.pm25 / 350) * 80)));

                  return (
                    <button
                      key={`${hour.time}-${idx}`}
                      type="button"
                      onClick={() => setSelectedHourIndex(idx)}
                      className={`flex flex-col items-center min-w-[44px] sm:min-w-[48px] p-1.5 rounded-xl transition-all cursor-pointer ${
                        isGolden
                          ? 'bg-emerald-500/20 border-2 border-emerald-400 shadow-glow-emerald -translate-y-1'
                          : isSelected
                          ? 'bg-white/15 border border-white/40'
                          : 'bg-emerald-950/30 border border-white/5 hover:bg-emerald-900/40'
                      }`}
                      title={`${hour.time}: PM2.5 ${hour.pm25} µg/m³, AQI ${hour.aqi}`}
                    >
                      {/* Golden Indicator Pill */}
                      <div className="h-4 flex items-center justify-center">
                        {isGolden && idx === goldenWindow.startIndex + 1 && (
                          <span className="text-[8px] font-bold text-emerald-200 font-mono tracking-tighter uppercase px-1 rounded bg-emerald-400/30 border border-emerald-400/40">
                            SAFEST
                          </span>
                        )}
                        {!isGolden && hour.isPeakDanger && idx % 3 === 0 && (
                          <span className="text-[8px] font-mono text-red-300 opacity-70">
                            PEAK
                          </span>
                        )}
                      </div>

                      {/* Bar */}
                      <div className="w-full flex items-end justify-center h-20 my-1">
                        <div
                          style={{ height: `${heightPx}px` }}
                          className={`w-4 sm:w-5 rounded-t-md transition-all ${barColor} ${
                            isGolden ? 'brightness-125' : ''
                          }`}
                        />
                      </div>

                      {/* PM2.5 Value */}
                      <span className={`text-[10px] font-mono font-bold ${
                        isGolden ? 'text-emerald-300' : hour.isPeakDanger ? 'text-red-300' : 'text-slate-300'
                      }`}>
                        {hour.pm25}
                      </span>

                      {/* Time */}
                      <span className="text-[9px] text-slate-400 whitespace-nowrap mt-0.5">
                        {hour.time.replace(':00', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Timeline Inspector Strip */}
            {activeHour && (
              <div className="mt-3 pt-3 border-t border-emerald-500/15 flex flex-wrap items-center justify-between text-xs text-slate-300 gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-emerald-300">
                    Selected Hour ({activeHour.time}):
                  </span>
                  <span>
                    PM2.5: <strong className="text-white font-mono">{activeHour.pm25} µg/m³</strong> | AQI:{' '}
                    <strong className="text-white font-mono">{activeHour.aqi}</strong>
                  </span>
                </div>

                <div className="text-[11px]">
                  {activeHour.pm25 <= 80 ? (
                    <span className="text-emerald-300 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      Safe window to open cross-ventilation
                    </span>
                  ) : activeHour.isPeakDanger ? (
                    <span className="text-red-400 font-semibold flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                      Peak inversion danger: keep windows sealed shut
                    </span>
                  ) : (
                    <span className="text-amber-300 font-semibold">
                      Moderate smog: limit outdoor exertion
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
