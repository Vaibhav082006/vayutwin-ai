import React from 'react';
import { 
  Users, 
  Baby, 
  HeartPulse, 
  Activity, 
  ShieldCheck, 
  Car, 
  Bike, 
  Bus, 
  Home, 
  Flame, 
  Sparkles, 
  Wind, 
  Trees, 
  Check, 
  AlertCircle,
  ShieldAlert,
  Info
} from 'lucide-react';

export const VULNERABILITY_PILLS = [
  {
    id: 'kids',
    label: 'Kids at Home',
    badge: 'High Vulnerability',
    desc: 'Developing alveolar pathways; 2x higher respiratory volume per kg.',
    icon: Baby,
    color: 'text-amber-400',
    weight: 1.5
  },
  {
    id: 'elderly',
    label: 'Elderly (60+)',
    badge: 'Cardiovascular Risk',
    desc: 'Fine PM2.5 crosses capillary walls, increasing arterial stiffness.',
    icon: HeartPulse,
    color: 'text-rose-400',
    weight: 1.4
  },
  {
    id: 'asthma',
    label: 'Asthma/Respiratory Sensitivity',
    badge: 'Bronchial Reactivity',
    desc: 'Fine particulate soot triggers rapid mucosal swelling and bronchospasms.',
    icon: Activity,
    color: 'text-red-400',
    weight: 1.6
  },
  {
    id: 'adults',
    label: 'Healthy Adults',
    badge: 'Standard Baseline',
    desc: 'General exposure monitoring; vulnerable during vigorous cardio.',
    icon: ShieldCheck,
    color: 'text-emerald-400',
    weight: 1.0
  }
];

export const MEMBERS_DATA = VULNERABILITY_PILLS;

export const COMMUTE_PILLS = [
  {
    id: 'petrol_car',
    label: 'Petrol Car',
    badge: 'Roadside Fumes',
    desc: 'Cabin AC draws in highway tailpipe exhaust unless set to strict recirculation.',
    icon: Car,
    exposureFactor: 1.3
  },
  {
    id: 'two_wheeler',
    label: 'Two-Wheeler',
    badge: 'Critical Direct Soot',
    desc: 'Direct facial inhalation of heavy diesel black carbon and tire micro-abrasives.',
    icon: Bike,
    exposureFactor: 1.8
  },
  {
    id: 'metro_ev',
    label: 'Metro/EV Bus',
    badge: 'Low Emission',
    desc: 'Shields from traffic canyons; watch for underground brake-dust drafts.',
    icon: Bus,
    exposureFactor: 1.1
  },
  {
    id: 'wfh',
    label: 'Work From Home',
    badge: 'Controlled Space',
    desc: 'Protected from roadside smog; focus on indoor air purification and cooking vents.',
    icon: Home,
    exposureFactor: 0.7
  }
];

export const INDOOR_HABIT_PILLS = [
  {
    id: 'gas_stove',
    label: 'Gas Stove (No Chimney)',
    badge: 'Combustion Hazard',
    type: 'hazard',
    desc: 'Emits intense nitrogen dioxide (NO2) and sub-micron soot directly in kitchen.',
    icon: Flame,
    color: 'text-orange-400'
  },
  {
    id: 'agarbatti',
    label: 'Agarbatti/Dhoop Daily',
    badge: 'Soot Multiplier',
    type: 'hazard',
    desc: 'Incense combustion releases benzene, toluene, and dense aromatic PM2.5.',
    icon: Sparkles,
    color: 'text-rose-400'
  },
  {
    id: 'cross_ventilation',
    label: 'Cross-Ventilation Open',
    badge: 'Air Exchange',
    type: 'neutral',
    desc: 'Crucial for CO2 purge during Golden Window; dangerous during morning inversion.',
    icon: Wind,
    color: 'text-cyan-400'
  },
  {
    id: 'air_purifier_plants',
    label: 'Air Purifier/Plants',
    badge: 'Active Bio-Shield',
    type: 'mitigation',
    desc: 'True-HEPA filtration & indoor plants actively capturing sub-micron aerosols.',
    icon: Trees,
    color: 'text-emerald-400'
  }
];

export default function FamilyLifestyleProfiler({
  selectedMembers,
  onToggleMember,
  selectedCommute,
  onSelectCommute,
  selectedHabits,
  onToggleHabit,
  currentPM25
}) {
  // Composite stress computation
  const memberWeight = selectedMembers.reduce((acc, id) => {
    const item = VULNERABILITY_PILLS.find((m) => m.id === id);
    return acc * (item ? item.weight : 1.0);
  }, 1.0);

  const commuteItem = COMMUTE_PILLS.find((c) => c.id === selectedCommute);
  const commuteFactor = commuteItem ? commuteItem.exposureFactor : 1.0;

  // Hazard habits increase stress, mitigation habits reduce stress
  const hasPurifier = selectedHabits.includes('air_purifier_plants');
  const hasGasStove = selectedHabits.includes('gas_stove');
  const hasAgarbatti = selectedHabits.includes('agarbatti');
  
  let habitFactor = 1.0;
  if (hasGasStove) habitFactor += 0.25;
  if (hasAgarbatti) habitFactor += 0.35;
  if (hasPurifier) habitFactor *= 0.55;

  const compositeScore = Math.min(
    100,
    Math.max(12, Math.round(memberWeight * commuteFactor * habitFactor * (currentPM25 / 18)))
  );

  return (
    <section className="relative overflow-hidden rounded-2xl glass-card border border-emerald-500/25 p-5 sm:p-7 text-white shadow-2xl">
      {/* Module Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-emerald-500/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-2">
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            <span>Module 2: Family &amp; Lifestyle Profiler</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
            Family &amp; Lifestyle Profiler
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/70 mt-0.5">
            Calibrate biological vulnerabilities, daily transit modes, and indoor habits to compute your lung stress profile.
          </p>
        </div>

        {/* Real-Time Composite Lung Stress Rating */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-black/40 px-3.5 py-2 rounded-xl border border-emerald-500/25">
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/80">
              Household Lung Stress Index
            </div>
            <div className="flex items-baseline justify-end gap-1 font-mono font-bold">
              <span className={`text-base ${
                compositeScore > 65 ? 'text-red-400' : compositeScore > 35 ? 'text-amber-400' : 'text-emerald-400'
              }`}>
                {compositeScore} / 100
              </span>
              <span className="text-[10px] text-slate-400">
                ({selectedMembers.length} vulnerable tags)
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="pt-6 space-y-7">
        {/* SECTION 1: Household Vulnerability */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-200/90 flex items-center gap-1.5">
              <span>1. Household Vulnerability</span>
              <span className="text-[11px] font-normal text-emerald-300/60 lowercase">
                (Multi-select all that apply)
              </span>
            </label>
            <span className="text-[11px] font-mono text-emerald-300/70 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
              {selectedMembers.length} Selected
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {VULNERABILITY_PILLS.map((pill) => {
              const isSelected = selectedMembers.includes(pill.id);
              const Icon = pill.icon;

              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => onToggleMember(pill.id)}
                  className={`flex flex-col text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-glow-emerald'
                      : 'bg-[#0F2E20]/50 border-emerald-500/15 text-slate-300 hover:bg-[#0F2E20]/80 hover:border-emerald-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-emerald-400/20 text-emerald-300' : 'bg-black/30 text-emerald-400'}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-white">{pill.label}</span>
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
                  <div className="text-[10px] font-mono text-emerald-300/70 mb-1">
                    {pill.badge}
                  </div>
                  <p className="text-[11px] text-emerald-100/60 leading-tight">
                    {pill.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: Daily Commute */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-200/90">
              2. Daily Commute
            </label>
            <span className="text-[11px] text-emerald-300/60">
              Determines direct outdoor roadway particulate dose
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {COMMUTE_PILLS.map((pill) => {
              const isSelected = selectedCommute === pill.id;
              const Icon = pill.icon;

              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => onSelectCommute(pill.id)}
                  className={`relative flex flex-col p-3.5 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-glow-emerald scale-[1.01]'
                      : 'bg-[#0F2E20]/50 border-emerald-500/15 text-slate-300 hover:bg-[#0F2E20]/80 hover:border-emerald-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-emerald-400/20 text-emerald-300' : 'bg-black/30 text-emerald-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/30 text-emerald-200 font-mono">
                      {pill.badge}
                    </span>
                  </div>

                  <div className="font-bold text-xs text-white mb-1">
                    {pill.label}
                  </div>
                  <p className="text-[11px] text-emerald-100/60 leading-tight">
                    {pill.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: Indoor Habits */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-200/90 flex items-center gap-1.5">
              <span>3. Indoor Habits</span>
              <span className="text-[11px] font-normal text-emerald-300/60 lowercase">
                (Indoor combustion &amp; air purification modifiers)
              </span>
            </label>
            <span className="text-[11px] font-mono text-emerald-300/70 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
              {selectedHabits.length} Active
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {INDOOR_HABIT_PILLS.map((pill) => {
              const isSelected = selectedHabits.includes(pill.id);
              const Icon = pill.icon;

              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => onToggleHabit(pill.id)}
                  className={`flex flex-col text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? pill.type === 'mitigation'
                        ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-glow-emerald'
                        : 'bg-amber-950/30 border-amber-500/40 text-white shadow-glow-amber'
                      : 'bg-[#0F2E20]/50 border-emerald-500/15 text-slate-300 hover:bg-[#0F2E20]/80 hover:border-emerald-500/30'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className={`p-1.5 rounded-lg ${
                        isSelected 
                          ? pill.type === 'mitigation' ? 'bg-emerald-400/20 text-emerald-300' : 'bg-amber-400/20 text-amber-300'
                          : 'bg-black/30 text-emerald-400'
                      }`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-white">{pill.label}</span>
                    </div>
                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center border transition-colors ${
                        isSelected
                          ? pill.type === 'mitigation' ? 'bg-emerald-400 border-emerald-300 text-emerald-950' : 'bg-amber-400 border-amber-300 text-amber-950'
                          : 'border-white/20'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>
                  <div className={`text-[10px] font-mono font-bold mb-1 ${
                    pill.type === 'mitigation' ? 'text-emerald-300' : 'text-amber-300'
                  }`}>
                    {pill.badge}
                  </div>
                  <p className="text-[11px] text-emerald-100/60 leading-tight">
                    {pill.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Context Advisory note */}
          {(hasGasStove || hasAgarbatti) && (
            <div className="mt-3 p-3 rounded-xl bg-amber-950/20 border border-amber-500/25 flex items-start gap-2.5 text-xs text-amber-200">
              <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
              <div className="leading-relaxed text-[11px]">
                <strong>Active Indoor Combustion:</strong> In unventilated indoor spaces, lighting agarbatti or cooking on unvented gas stoves can push indoor PM2.5 to <strong>150–250 µg/m³</strong>, matching street smog levels.
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
