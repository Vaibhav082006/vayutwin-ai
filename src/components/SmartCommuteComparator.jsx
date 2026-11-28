import React, { useState, useMemo } from 'react';
import {
  Car,
  Bike,
  Train,
  Home,
  Wind,
  Sparkles,
  CheckCircle2,
  TrendingDown,
  IndianRupee,
  ArrowRight,
  Sliders
} from 'lucide-react';

const COMMUTE_MODELS = [
  {
    id: 'petrol_car',
    label: 'Petrol Car',
    shortLabel: 'Petrol Car',
    icon: Car,
    co2PerKm: 0.205, // kg CO2 / km (urban stop-go Indian traffic)
    fuelKmPerLitre: 14,
    petrolPricePerLitre: 102,
    exposureLevel: 'High',
    exposureFactor: 1.35
  },
  {
    id: 'two_wheeler',
    label: 'Two-Wheeler',
    shortLabel: 'Two-Wheeler',
    icon: Bike,
    co2PerKm: 0.068, // kg CO2 / km
    fuelKmPerLitre: 45,
    petrolPricePerLitre: 102,
    exposureLevel: 'Extreme',
    exposureFactor: 1.85
  },
  {
    id: 'metro_ev',
    label: 'Metro / EV Bus',
    shortLabel: 'Metro / EV Bus',
    icon: Train,
    co2PerKm: 0.026, // kg CO2 / passenger-km
    farePerKm: 2.3,
    minMonthlyCost: 450,
    maxMonthlyCost: 2400,
    exposureLevel: 'Low',
    exposureFactor: 0.65
  },
  {
    id: 'wfh',
    label: 'Carpool / Hybrid WFH',
    shortLabel: 'Carpool / Hybrid WFH',
    icon: Home,
    co2PerKm: 0.015, // shared 4-way carpool + WFH hybrid amortized footprint
    carpoolSplitCostRatio: 0.2,
    exposureLevel: 'Minimal',
    exposureFactor: 0.4
  }
];

const WORKING_DAYS_PER_MONTH = 22;

export default function SmartCommuteComparator({
  selectedCommute = 'two_wheeler',
  currentPM25 = 185,
  cityName = 'Delhi',
  onApplyBestAlternative
}) {
  const [distanceKm, setDistanceKm] = useState(15);
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Dynamic smog severity scaling (higher ambient PM2.5 amplifies roadside inhalation penalty)
  const smogMultiplier = useMemo(() => {
    return Math.min(1.6, Math.max(0.8, currentPM25 / 150));
  }, [currentPM25]);

  const computedOptions = useMemo(() => {
    return COMMUTE_MODELS.map((model) => {
      const dailyCo2Kg = distanceKm * model.co2PerKm;
      const monthlyCo2Kg = Math.round(dailyCo2Kg * WORKING_DAYS_PER_MONTH);

      let monthlyCostInr = 0;
      if (model.id === 'petrol_car' || model.id === 'two_wheeler') {
        monthlyCostInr = Math.round(
          (distanceKm / model.fuelKmPerLitre) * model.petrolPricePerLitre * WORKING_DAYS_PER_MONTH
        );
      } else if (model.id === 'metro_ev') {
        monthlyCostInr = Math.round(
          Math.min(
            model.maxMonthlyCost,
            Math.max(model.minMonthlyCost, distanceKm * model.farePerKm * WORKING_DAYS_PER_MONTH)
          )
        );
      } else {
        // Hybrid WFH + shared carpool split (approx. 8 shared days/month)
        monthlyCostInr = Math.round((distanceKm / 14) * 102 * 8 * model.carpoolSplitCostRatio);
      }

      const effectiveExposureScore = Math.round(currentPM25 * model.exposureFactor);

      return {
        ...model,
        dailyCo2Kg: Number(dailyCo2Kg.toFixed(2)),
        monthlyCo2Kg,
        monthlyCostInr,
        effectiveExposureScore
      };
    });
  }, [distanceKm, currentPM25]);

  const currentOption = useMemo(() => {
    return computedOptions.find((o) => o.id === selectedCommute) || computedOptions[1];
  }, [computedOptions, selectedCommute]);

  // Select best lower-emission alternative relative to the user's current mode
  const bestAlternative = useMemo(() => {
    const candidates = computedOptions.filter((o) => o.id !== currentOption.id);
    return candidates.sort((a, b) => {
      const scoreA = a.exposureFactor * 12 + a.monthlyCo2Kg * 0.1;
      const scoreB = b.exposureFactor * 12 + b.monthlyCo2Kg * 0.1;
      return scoreA - scoreB;
    })[0];
  }, [computedOptions, currentOption]);

  // Dynamic 1-Sentence Direct Impact Explanation comparing each mode against current commute
  const getDirectImpactExplanation = (option) => {
    if (option.id === currentOption.id) {
      return `Your current ${distanceKm} km/day baseline in ${cityName} emits ${option.monthlyCo2Kg} kg CO2/month with ${option.exposureLevel.toLowerCase()} personal PM2.5 inhalation (~${option.effectiveExposureScore} µg/m³ roadside dose).`;
    }

    const co2SavedMonth = currentOption.monthlyCo2Kg - option.monthlyCo2Kg;
    const exposureDropPct = Math.round(
      ((currentOption.exposureFactor - option.exposureFactor) / currentOption.exposureFactor) * 100
    );

    if (co2SavedMonth > 0 && exposureDropPct > 0) {
      return `Switching ${distanceKm} km/day from ${currentOption.shortLabel} to ${option.shortLabel} cuts ${co2SavedMonth} kg CO2/month and reduces your toxic roadside inhalation by ${exposureDropPct}%.`;
    }
    if (exposureDropPct > 0) {
      return `Switching ${distanceKm} km/day from ${currentOption.shortLabel} to ${option.shortLabel} reduces your toxic roadside PM2.5 inhalation by ${exposureDropPct}% in ${cityName}.`;
    }
    if (co2SavedMonth > 0) {
      return `Switching ${distanceKm} km/day from ${currentOption.shortLabel} to ${option.shortLabel} cuts ${co2SavedMonth} kg CO2/month, though roadside particulate exposure stays elevated.`;
    }
    return `Choosing ${option.shortLabel} for ${distanceKm} km/day adds +${Math.abs(co2SavedMonth)} kg CO2/month and increases personal smog exposure vs ${currentOption.shortLabel}.`;
  };

  // Savings payload injected into Module 3 Digital Twin Scorecard
  const bestSwapSavings = useMemo(() => {
    const co2SavedKgPerMonth = Math.max(4, currentOption.monthlyCo2Kg - bestAlternative.monthlyCo2Kg);
    const rupeesSavedPerMonth = Math.max(0, currentOption.monthlyCostInr - bestAlternative.monthlyCostInr);

    const factorDiff = Math.max(0.18, currentOption.exposureFactor - bestAlternative.exposureFactor);
    const pm25ReductionPercent = Math.min(
      68,
      Math.max(15, Math.round((factorDiff / Math.max(0.65, currentOption.exposureFactor)) * 70))
    );

    const commuteHoursPerDay = Math.min(2.5, Math.max(0.4, distanceKm / 18));
    const cigarettesAvoidedPerWeek = Number(
      Math.min(
        21.0,
        Math.max(2.0, ((currentPM25 * factorDiff * smogMultiplier * (commuteHoursPerDay / 24)) / 22) * 5.5)
      ).toFixed(1)
    );

    return {
      fromLabel: currentOption.shortLabel,
      toLabel: bestAlternative.label,
      distanceKm,
      co2SavedKgPerMonth,
      rupeesSavedPerMonth,
      pm25ReductionPercent,
      cigarettesAvoidedPerWeek
    };
  }, [currentOption, bestAlternative, distanceKm, currentPM25, smogMultiplier]);

  const handleApply = () => {
    if (onApplyBestAlternative) {
      onApplyBestAlternative(bestSwapSavings);
    }
    setAppliedSuccess(true);
    setTimeout(() => setAppliedSuccess(false), 3200);
  };

  const getExposureBadgeClasses = (level) => {
    switch (level) {
      case 'Extreme':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      case 'High':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Low':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40';
      case 'Minimal':
      default:
        return 'bg-teal-500/20 text-teal-300 border-teal-400/40';
    }
  };

  return (
    <section className="relative overflow-hidden rounded-2xl glass-card border border-emerald-500/20 p-5 sm:p-7 text-white shadow-2xl transition-all duration-300">
      {/* Subtle ambient glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-emerald-500/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-2">
            <Sliders className="w-3.5 h-3.5 text-emerald-400" />
            <span>Smart Commute &amp; Lifestyle Choice Comparator</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black tracking-tight text-white">
            Compare Commute Emissions, Toxic Dose &amp; Monthly Spend
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100/70 mt-0.5">
            Calibrated against <span className="text-emerald-300 font-semibold">{cityName}&apos;s</span> live {currentPM25} µg/m³ PM2.5 and your daily travel distance.
          </p>
        </div>

        <div className="self-start sm:self-auto bg-black/40 px-3.5 py-2 rounded-xl border border-emerald-500/20 text-right">
          <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/75">
            Current Mode
          </div>
          <div className="text-xs sm:text-sm font-extrabold text-white flex items-center justify-end gap-1.5 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span>{currentOption.label}</span>
          </div>
        </div>
      </div>

      {/* Daily Travel Distance Slider (2 km to 50 km, default 15 km) */}
      <div className="mt-5 p-4 rounded-xl bg-[#071A12]/85 border border-emerald-500/20">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <label
            htmlFor="commute-distance-slider"
            className="text-xs font-bold uppercase tracking-wider text-emerald-200 flex items-center gap-2"
          >
            <Sliders className="w-4 h-4 text-emerald-400" />
            <span>Daily Travel Distance (Round-Trip)</span>
          </label>
          <div className="flex items-center gap-2">
            <span className="text-sm font-mono font-black text-emerald-300 bg-emerald-950/90 px-3 py-1 rounded-lg border border-emerald-400/35">
              {distanceKm} km / day
            </span>
            <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
              ({distanceKm * WORKING_DAYS_PER_MONTH} km / month)
            </span>
          </div>
        </div>

        <input
          id="commute-distance-slider"
          type="range"
          min="2"
          max="50"
          step="1"
          value={distanceKm}
          onChange={(e) => setDistanceKm(Number(e.target.value))}
          className="w-full h-2 bg-emerald-950 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none"
        />

        <div className="flex justify-between text-[10px] font-mono text-emerald-200/50 mt-1.5">
          <span>2 km (Local)</span>
          <span>15 km (Default Avg)</span>
          <span>30 km (Cross-City)</span>
          <span>50 km (NCR Corridor)</span>
        </div>
      </div>

      {/* 4-Column Comparison Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-5">
        {computedOptions.map((opt) => {
          const Icon = opt.icon;
          const isCurrent = opt.id === currentOption.id;
          const isBest = opt.id === bestAlternative.id;

          return (
            <div
              key={opt.id}
              className={`relative p-4 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                isBest
                  ? 'bg-gradient-to-b from-emerald-500/20 via-[#0F2E20]/90 to-[#071A12]/90 border-emerald-400/60 shadow-glow-emerald'
                  : isCurrent
                  ? 'bg-amber-950/20 border-amber-400/45'
                  : 'bg-[#0F2E20]/55 border-emerald-500/20 hover:border-emerald-400/40'
              }`}
            >
              <div>
                {/* Icon + Status Badge */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className={`p-2 rounded-lg border ${
                      isBest
                        ? 'bg-emerald-400/20 border-emerald-400/40 text-emerald-300'
                        : isCurrent
                        ? 'bg-amber-500/20 border-amber-400/40 text-amber-300'
                        : 'bg-black/35 border-white/10 text-emerald-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  {isBest && (
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/40 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Best Choice
                    </span>
                  )}
                  {isCurrent && !isBest && (
                    <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 border border-amber-400/40">
                      Current
                    </span>
                  )}
                </div>

                {/* Option Title */}
                <h4 className="text-sm font-extrabold text-white mb-3 leading-snug">
                  {opt.label}
                </h4>

                {/* 3 Core Metrics */}
                <div className="space-y-2 text-xs">
                  {/* Monthly CO2 Emitted */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-black/35 border border-white/5">
                    <span className="text-[11px] text-slate-300 flex items-center gap-1.5">
                      <TrendingDown className="w-3.5 h-3.5 text-teal-400" />
                      Monthly CO2
                    </span>
                    <span className="font-mono font-bold text-white">
                      {opt.monthlyCo2Kg} kg
                    </span>
                  </div>

                  {/* Personal Toxic PM2.5 Exposure Level */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-black/35 border border-white/5">
                    <span className="text-[11px] text-slate-300 flex items-center gap-1.5">
                      <Wind className="w-3.5 h-3.5 text-emerald-400" />
                      PM2.5 Dose
                    </span>
                    <span
                      className={`text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full border ${getExposureBadgeClasses(
                        opt.exposureLevel
                      )}`}
                    >
                      {opt.exposureLevel}
                    </span>
                  </div>

                  {/* Monthly Fuel/Commute Cost */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-black/35 border border-white/5">
                    <span className="text-[11px] text-slate-300 flex items-center gap-1.5">
                      <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
                      Monthly Cost
                    </span>
                    <span className="font-mono font-bold text-emerald-200">
                      ₹{opt.monthlyCostInr.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* 1-Sentence Direct Impact Explanation */}
              <div className="mt-3 pt-2.5 border-t border-white/10">
                <p className="text-[11px] leading-relaxed text-emerald-100/80 font-medium">
                  {getDirectImpactExplanation(opt)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Bar: Switch to Best Alternative (+Boost My Twin) */}
      <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-[#082419] via-[#0C2F20] to-[#082419] border border-emerald-500/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-extrabold text-white">
            <Sparkles className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>
              Best Switch: {bestSwapSavings.fromLabel} → {bestSwapSavings.toLabel} ({distanceKm} km/day)
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-emerald-200/85">
            <span className="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 font-bold">
              -{bestSwapSavings.cigarettesAvoidedPerWeek} Cigs/wk
            </span>
            <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
              -{bestSwapSavings.pm25ReductionPercent}% Commute PM2.5
            </span>
            <span className="px-2 py-0.5 rounded bg-teal-500/15 border border-teal-500/30 text-teal-300 font-bold">
              +{bestSwapSavings.co2SavedKgPerMonth} kg CO2/mo
            </span>
            {bestSwapSavings.rupeesSavedPerMonth > 0 && (
              <span className="px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 font-bold">
                Save ₹{bestSwapSavings.rupeesSavedPerMonth.toLocaleString('en-IN')}/mo
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleApply}
          className={`w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-extrabold text-xs sm:text-sm transition-all cursor-pointer flex-shrink-0 ${
            appliedSuccess
              ? 'bg-emerald-400 text-emerald-950 shadow-glow-emerald'
              : 'bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-emerald-950 shadow-glow-emerald hover:scale-[1.01] active:scale-[0.99]'
          }`}
        >
          {appliedSuccess ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Boost Applied to Digital Twin!</span>
            </>
          ) : (
            <>
              <TrendingDown className="w-4 h-4" />
              <span>Switch to Best Alternative (+Boost My Twin)</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
