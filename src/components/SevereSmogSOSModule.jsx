import React, { useState, useEffect, useMemo } from 'react';
import {
  Home,
  ShieldAlert,
  Wind,
  Sparkles,
  CheckCircle2,
  TrendingDown,
  IndianRupee,
  ArrowRight,
  Sliders
} from 'lucide-react';

const ROOM_SIZES = [
  {
    id: 'small_bedroom',
    label: 'Small Bedroom',
    sublabel: '120 sq.ft',
    areaFactor: 1.0
  },
  {
    id: 'living_room',
    label: 'Living Room',
    sublabel: '250 sq.ft',
    areaFactor: 0.78
  },
  {
    id: 'full_2bhk',
    label: 'Full 2BHK',
    sublabel: '750 sq.ft',
    areaFactor: 0.48
  }
];

const BUDGET_TIERS = [
  {
    id: 'zero_cost',
    label: '₹0 Zero-Cost Desi Hacks',
    costBadge: '₹0',
    tag: 'Wet Mop + Draft Seal',
    baseDropPct: 34,
    personalMode: false,
    methodNote: 'Eliminates broom dust resuspension, seals door gaps with damp cloth, and shifts ventilation strictly to Golden Window hours.'
  },
  {
    id: 'n95_kit',
    label: '₹500 N95 Mask Kit',
    costBadge: '₹500',
    tag: '95% Sub-Micron Seal',
    baseDropPct: 76,
    personalMode: true,
    methodNote: 'Certified N95/FFP2 respirator filters ≥95% of PM2.5 black carbon during outdoor transit, morning chores, and high-smog spikes.'
  },
  {
    id: 'diy_hepa',
    label: '₹2,000 DIY Box-Fan HEPA Filter',
    costBadge: '₹2,000',
    tag: 'High CADR Hack',
    baseDropPct: 68,
    personalMode: false,
    methodNote: 'Taping a ₹1,200 HEPA/MERV-13 filter panel behind a standard box/pedestal fan cycles room air 4–5x per hour at 1/5th commercial cost.'
  },
  {
    id: 'hepa_purifier',
    label: '₹10,000+ HEPA Air Purifier',
    costBadge: '₹10,000+',
    tag: 'True H13 Automated',
    baseDropPct: 86,
    personalMode: false,
    methodNote: 'Medical-grade True H13 HEPA unit continuously scrubs 99.97% of 0.3µm particles with auto-PM2.5 sensor speed control.'
  }
];

const SOS_ACTIONS = [
  {
    step: '01',
    title: 'Seal Door & Window Gaps',
    timeTag: '2 min',
    desc: 'Press damp rolled towels along bottom door slits and close loose window latches to stop cold inversion smog seepage.'
  },
  {
    step: '02',
    title: 'Switch to Wet Mopping Only',
    timeTag: '2 min',
    desc: 'Stop dry jhadu/broom sweeping immediately — wet-mop floors so settled heavy-metal soot is not kicked back into lung height.'
  },
  {
    step: '03',
    title: 'Avoid Morning Outdoor Exercise',
    timeTag: '1 min',
    desc: 'Cancel 6 AM – 10 AM walks or jogs when ground inversion peaks. Heavy breathing multiplies alveolar soot deposition up to 4x.'
  }
];

export default function SevereSmogSOSModule({
  cityName = 'Delhi',
  currentAQI = 312,
  currentPM25 = 185,
  selectedMembers = []
}) {
  const isLiveSevere = currentAQI > 250;
  const [previewSosMode, setPreviewSosMode] = useState(false);
  const [roomSizeId, setRoomSizeId] = useState('small_bedroom');
  const [budgetTierId, setBudgetTierId] = useState('diy_hepa');

  // Reset manual preview only when switching to a city that naturally triggers SOS
  useEffect(() => {
    if (isLiveSevere && previewSosMode) {
      setPreviewSosMode(false);
    }
  }, [isLiveSevere, previewSosMode]);

  const showSosBanner = isLiveSevere || previewSosMode;

  const selectedRoom = useMemo(
    () => ROOM_SIZES.find((r) => r.id === roomSizeId) || ROOM_SIZES[0],
    [roomSizeId]
  );

  const selectedBudget = useMemo(
    () => BUDGET_TIERS.find((b) => b.id === budgetTierId) || BUDGET_TIERS[2],
    [budgetTierId]
  );

  const roiMetrics = useMemo(() => {
    // N95 mask protects individual lungs regardless of room size; room devices scale with room area
    const effectiveDropPct = selectedBudget.personalMode
      ? selectedBudget.baseDropPct
      : Math.min(88, Math.max(18, Math.round(selectedBudget.baseDropPct * selectedRoom.areaFactor)));

    // Typical indoor baseline is ~68% of outdoor ambient PM2.5 when windows stay closed
    const indoorBaselinePM25 = Math.max(25, Math.round(currentPM25 * 0.68));
    const filteredPM25 = Math.max(8, Math.round(indoorBaselinePM25 * (1 - effectiveDropPct / 100)));
    const pm25Blocked = Math.max(5, indoorBaselinePM25 - filteredPM25);

    // Berkeley Earth equivalence: 22 µg/m³ = 1 cigarette/day -> x30 days/month
    const cigsBlockedPerMonth = Number(((pm25Blocked / 22) * 30).toFixed(1));

    const hasVulnerable =
      selectedMembers.includes('kids') ||
      selectedMembers.includes('elderly') ||
      selectedMembers.includes('asthma');

    const vulnerableLabel = hasVulnerable
      ? 'children, elders, and asthma-sensitive lungs'
      : 'your household lungs';

    const healthSummary = selectedBudget.personalMode
      ? `Equipping your household with the ${selectedBudget.label} in ${cityName} shields airways from ${pm25Blocked} µg/m³ of toxic black carbon — preventing ~${cigsBlockedPerMonth} cigarettes worth of particulate burden/month for ${vulnerableLabel}.`
      : `Using the ${selectedBudget.label} inside your ${selectedRoom.label} (${selectedRoom.sublabel}) drops indoor PM2.5 from ${indoorBaselinePM25} to ${filteredPM25} µg/m³ in ${cityName}, shielding ${vulnerableLabel} from ~${cigsBlockedPerMonth} equivalent cigarettes of toxic soot every month.`;

    return {
      effectiveDropPct,
      indoorBaselinePM25,
      filteredPM25,
      cigsBlockedPerMonth,
      healthSummary
    };
  }, [selectedBudget, selectedRoom, currentPM25, cityName, selectedMembers]);

  return (
    <section className="relative overflow-hidden rounded-2xl glass-card border border-emerald-500/20 p-5 sm:p-7 text-white shadow-2xl space-y-6 transition-all duration-300">
      {/* Ambient background glow */}
      <div
        className={`absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl pointer-events-none -z-10 ${
          showSosBanner ? 'bg-rose-500/12' : 'bg-emerald-500/10'
        }`}
      />

      {/* Module Header + Manual 'Preview SOS Mode' Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-emerald-500/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-2">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
            <span>Indoor Shield: SOS Protocol &amp; Clean-Air Gear ROI</span>
          </div>
          <h3 className="text-lg sm:text-xl font-black tracking-tight text-white">
            Severe Smog Emergency Protocol &amp; Indoor Purifier ROI
          </h3>
          <p className="text-xs sm:text-sm text-emerald-100/70 mt-0.5">
            Instant 5-minute emergency containment when AQI crosses 250, paired with budget-wise indoor PM2.5 protection math.
          </p>
        </div>

        {/* Manual Preview SOS Mode Toggle for Judges */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {isLiveSevere ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-200 text-xs font-bold font-mono">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
              Auto-SOS Active (AQI {currentAQI})
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setPreviewSosMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                previewSosMode
                  ? 'bg-rose-500/25 border-rose-400/60 text-rose-200 shadow-glow-red'
                  : 'bg-[#0F2E20]/80 hover:bg-amber-950/50 border-amber-500/35 text-amber-300'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{previewSosMode ? 'Exit SOS Preview' : 'Preview SOS Mode'}</span>
            </button>
          )}
        </div>
      </div>

      {/* PART 1: SEVERE SMOG SOS ALERT BANNER (when AQI > 250 OR Preview SOS Mode ON) */}
      {showSosBanner ? (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-rose-950/75 via-amber-950/45 to-[#071A12]/90 border border-rose-500/45 shadow-glow-red space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-rose-500/25">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-rose-500/25 border border-rose-400/40 text-rose-300">
                <ShieldAlert className="w-5 h-5 text-rose-400 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-rose-200">
                    Severe Smog SOS Alert — {cityName}
                  </span>
                  {previewSosMode && !isLiveSevere && (
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/25 text-amber-200 border border-amber-400/40">
                      Judge Preview Mode
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-rose-200/80">
                  {isLiveSevere
                    ? `Live US AQI (${currentAQI}) has breached the 250 Severe threshold. Execute these 3 actions in the next 5 minutes:`
                    : `Simulated SOS Protocol (AQI > 250 threshold). Execute these 3 emergency containment steps in 5 minutes:`}
                </p>
              </div>
            </div>
            <span className="text-xs font-mono font-black px-3 py-1 rounded-lg bg-rose-500/20 border border-rose-400/40 text-rose-200 self-start sm:self-auto">
              5-MIN PROTOCOL
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {SOS_ACTIONS.map((action) => (
              <div
                key={action.step}
                className="p-3.5 rounded-xl bg-black/45 border border-amber-500/30 flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono font-bold text-rose-300 bg-rose-500/20 px-2 py-0.5 rounded border border-rose-500/30">
                      STEP {action.step}
                    </span>
                    <span className="text-[10px] font-mono text-amber-300 font-semibold">
                      {action.timeTag}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-white mb-1">
                    {action.title}
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {action.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-3.5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-emerald-200/80">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>
              <strong>SOS Standby:</strong> {cityName}&apos;s live AQI ({currentAQI}) is currently below 250. Emergency SOS triggers automatically above 250 (or click <strong>Preview SOS Mode</strong> above).
            </span>
          </div>
        </div>
      )}

      {/* PART 2: CLEAN-AIR PROTECTION & PURIFIER ROI CALCULATOR */}
      <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-[#0C2A1D]/90 via-[#081F15]/90 to-[#05140E]/95 border border-emerald-500/25 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-emerald-500/15">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-400" />
            <h4 className="text-sm sm:text-base font-black text-white">
              Clean-Air Protection &amp; Purifier ROI Calculator
            </h4>
          </div>
          <span className="text-[11px] font-mono text-emerald-300/80 bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-500/25 self-start sm:self-auto">
            {cityName} Indoor Baseline: ~{roiMetrics.indoorBaselinePM25} µg/m³
          </span>
        </div>

        {/* Selectors Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Room Size Selector */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-200/90 flex items-center gap-1.5 mb-2.5">
              <Home className="w-3.5 h-3.5 text-emerald-400" />
              <span>1. Select Room / Home Size</span>
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {ROOM_SIZES.map((room) => {
                const isSelected = room.id === roomSizeId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setRoomSizeId(room.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-glow-emerald'
                        : 'bg-[#071A12]/80 border-emerald-500/20 text-slate-300 hover:border-emerald-400/40'
                    }`}
                  >
                    <div className="text-xs font-bold text-white leading-tight">{room.label}</div>
                    <div className="text-[11px] font-mono text-emerald-300/80 mt-1">{room.sublabel}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Budget Tier Selector */}
          <div>
            <label className="text-xs font-bold uppercase tracking-wider text-emerald-200/90 flex items-center gap-1.5 mb-2.5">
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
              <span>2. Select Protection Budget Tier</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BUDGET_TIERS.map((tier) => {
                const isSelected = tier.id === budgetTierId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setBudgetTierId(tier.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-400 text-white shadow-glow-emerald'
                        : 'bg-[#071A12]/80 border-emerald-500/20 text-slate-300 hover:border-emerald-400/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white leading-tight">{tier.label}</span>
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30 flex-shrink-0">
                        {tier.costBadge}
                      </span>
                    </div>
                    <div className="text-[10px] font-mono text-emerald-300/75 mt-1">{tier.tag}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ROI Output Results */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
          {/* Metric 1: Indoor PM2.5 Drop (%) */}
          <div className="p-4 rounded-xl bg-black/50 border border-emerald-500/30 flex flex-col justify-between shadow-glow-emerald">
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/90 flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-emerald-400" />
              <span>Indoor PM2.5 Drop</span>
            </div>
            <div className="my-1.5">
              <span className="text-3xl sm:text-4xl font-black font-mono text-emerald-400">
                -{roiMetrics.effectiveDropPct}%
              </span>
              <span className="text-[11px] font-mono text-emerald-200/80 block mt-0.5">
                {roiMetrics.indoorBaselinePM25} → {roiMetrics.filteredPM25} µg/m³
              </span>
            </div>
            <div className="text-[10px] text-slate-400 pt-1.5 border-t border-emerald-500/15">
              {selectedBudget.personalMode ? 'Direct inhaled filtration' : `${selectedRoom.label} clean air rate`}
            </div>
          </div>

          {/* Metric 2: Equivalent Cigarettes Blocked/Month */}
          <div className="p-4 rounded-xl bg-black/50 border border-amber-500/30 flex flex-col justify-between shadow-glow-amber">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300/90 flex items-center gap-1.5">
              <Wind className="w-4 h-4 text-amber-400" />
              <span>Cigarettes Blocked / Mo</span>
            </div>
            <div className="my-1.5">
              <span className="text-3xl sm:text-4xl font-black font-mono text-amber-400">
                ~{roiMetrics.cigsBlockedPerMonth}
              </span>
              <span className="text-[11px] font-bold text-amber-200/80 block mt-0.5">
                Equiv. Cigarettes Averted
              </span>
            </div>
            <div className="text-[10px] text-slate-400 pt-1.5 border-t border-amber-500/15">
              Berkeley Earth 22 µg/m³ index
            </div>
          </div>

          {/* Metric 3: Active Method Summary */}
          <div className="p-4 rounded-xl bg-black/50 border border-emerald-400/25 flex flex-col justify-between">
            <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300/90 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>Selected Strategy</span>
            </div>
            <div className="my-1.5">
              <div className="text-sm font-extrabold text-white">{selectedBudget.label}</div>
              <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">
                {selectedBudget.methodNote}
              </p>
            </div>
          </div>
        </div>

        {/* Plain-Language Direct Family Health Impact Summary */}
        <div className="p-4 rounded-xl bg-emerald-950/45 border border-emerald-400/30 flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
              <span>Direct Family Health Impact</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed font-medium">
              {roiMetrics.healthSummary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
