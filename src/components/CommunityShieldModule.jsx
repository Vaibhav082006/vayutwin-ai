import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Building2, 
  Share2, 
  Copy, 
  Check, 
  TreePine, 
  Sparkles, 
  FileWarning 
} from 'lucide-react';

export default function CommunityShieldModule({
  cityName = 'Delhi NCR',
  currentAQI = 312,
  currentPM25 = 185,
  goldenWindowText = '01:00 PM – 04:00 PM',
  userCO2PerMonth = 34
}) {
  // Community Multiplier Slider (10 to 500 households, default 60)
  const [households, setHouseholds] = useState(60);
  const [activeTab, setActiveTab] = useState('whatsapp'); // 'whatsapp' | 'anti_burning' | 'complaint'
  const [copiedType, setCopiedType] = useState(null);

  // Scaled collective metrics
  const collectiveMetrics = useMemo(() => {
    const baseCO2 = userCO2PerMonth > 0 ? userCO2PerMonth : 30;
    const totalCO2 = Math.round(baseCO2 * households);
    // 1 mature tree absorbs ~21 kg CO2 / year (or monthly equivalent factor)
    const treesEquivalent = Math.max(1, Math.round(totalCO2 / 21));
    // Localized PM2.5 reduction from zero-idling, no-burning & synchronized schedule
    const neighborhoodPM25Drop = Math.min(28, Math.round(8 + (households / 500) * 18));

    return {
      totalCO2,
      treesEquivalent,
      neighborhoodPM25Drop
    };
  }, [households, userCO2PerMonth]);

  // 3 Instant Location-Aware Community Templates
  const templates = useMemo(() => {
    const todayStr = new Date().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });

    return {
      whatsapp: `🚨 *URGENT RWA AIR QUALITY ALERT: ${cityName.toUpperCase()}* 🚨
📅 *Date:* ${todayStr} | *Live US AQI:* ${currentAQI} (Severe Winter Smog)

Dear Residents & Society Members,
Ambient PM2.5 in our area is currently high (${currentPM25} µg/m³). Inversion thermal lid is trapping ground-level vehicular smoke.

*Society Health Advisory:*
1. 🚸 *Bachhon ka Outdoor Play:* Subah 11 AM se pehle bachhon aur senior citizens ko parks ya balconies mein heavy exercise bilkul mat karne dein.
2. ☀️ *Safe Clean-Air Window:* Aaj khidkiyan kholne ya dhoop mein walk ke liye safest time *${goldenWindowText}* hai.
3. 🚗 *Zero-Idling Gate Rule:* Society main gate aur school bus drop-points par engines OFF rakhein. Idling vehicles spike ground-level soot by 400%.
4. 😷 *Mask Recommendation:* Outdoor transit mein normal kapde ke badle ISI-marked N95/FFP2 mask pehnein.

_Shared via VayuTwin AI — RWA & Mohalla Collective Shield_`,

      anti_burning: `⚠️ *PUBLIC NOTICE: ZERO TOLERANCE FOR OPEN LEAF & GARBAGE BURNING* ⚠️
🏘️ *Resident Welfare Association (RWA) & Mohalla Committee*
📍 *Location:* ${cityName} | *Current Air Quality:* AQI ${currentAQI}

*To all Residents, Security Staff, and Sanitation Workers:*

It is strictly requested NOT to burn dry leaves, garden cuttings, or plastic waste within society premises or road margins.

*Kripya Dhyaan Dein:*
• Winter thermal inversion ke karan kooda jalane ka toxic smoke aasman mein nahi jaata, balki zameen par hi phail jata hai.
• 1 dry leaf pile jalane se utna hi PM2.5 aur toxic dioxin nikalta hai jitna 500 gaadiyon ke exhaust se!
• Chhote bachhon aur buzurgon mein asthma attacks aur saans phoolne ki shikayat turant badh jaati hai.

*Alternative Action:*
Collect garden waste in designated compost pits. If open burning is spotted, kindly inform security immediately at the intercom. Violations are punishable under National Green Tribunal (NGT) rules.

_Let us keep our children's breathing air safe this winter._`,

      complaint: `To,
The Member Secretary / Regional Officer,
State Pollution Control Board & Municipal Corporation,
${cityName}, India.

Subject: Formal Complaint regarding severe local air pollution and violation of NGT dust & waste burning norms.

Respected Officer,

I am writing on behalf of our residential society (${households} households in ${cityName}). Current ambient air quality in our ward is recorded at AQI ${currentAQI} (PM2.5: ${currentPM25} µg/m³), posing severe respiratory hazards to children and senior citizens.

We request your immediate intervention against the following continuous localized violations in our vicinity:
1. Open burning of dry horticultural waste / municipal trash during night and early morning hours.
2. Uncovered construction debris and lack of water sprinkling on surrounding service roads, causing heavy re-suspension of dust.

As per statutory guidelines under the Air (Prevention and Control of Pollution) Act and CAQM/CPCB directives, we urge the enforcement flying squad to inspect this sector, penalize violators, and deploy mechanized road sweeping.

Thanking you,
Concerned Citizen & RWA Representative,
${cityName}
[Generated via VayuTwin AI Municipal Shield]`
    };
  }, [cityName, currentAQI, currentPM25, goldenWindowText, households]);

  const activeMessageText = templates[activeTab];

  const handleCopyText = (type) => {
    navigator.clipboard?.writeText(activeMessageText);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  const handleWhatsAppShare = () => {
    handleCopyText('whatsapp_share');
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(activeMessageText)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="community-shield" className="relative overflow-hidden rounded-2xl glass-card border border-emerald-500/25 p-5 sm:p-7 text-white shadow-2xl transition-all duration-300">
      {/* Ambient background glows */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Module Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-emerald-500/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-2">
            <Building2 className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Module 5: Mohalla &amp; RWA Community Shield</span>
            <span className="text-white/30">•</span>
            <span className="text-[11px] font-mono text-emerald-200">Collective Impact Multiplier</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
            Mohalla &amp; RWA Community Shield
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/70 mt-0.5">
            Scale your individual household habits into society-wide clean-air impact and generate 1-click WhatsApp alerts for your mohalla.
          </p>
        </div>

        {/* Collective Scale Badge */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-black/40 px-3.5 py-2 rounded-xl border border-emerald-500/25">
          <Users className="w-4 h-4 text-emerald-400" />
          <div className="text-right">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/80">
              Community Multiplier
            </div>
            <div className="text-xs font-mono font-bold text-white">
              {households} Households Society
            </div>
          </div>
        </div>
      </div>

      <div className="pt-6 space-y-6">
        {/* COMMUNITY MULTIPLIER SLIDER (10 to 500 Households) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-[#0F2E20]/90 via-[#0A2419]/90 to-black/80 border border-emerald-400/35 shadow-glow-emerald">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-emerald-400" />
                <span>Simulate Society Adoption Scale (Community Multiplier)</span>
              </span>
              <p className="text-[11px] text-emerald-100/70 mt-0.5">
                Slide to see what happens when your apartment wing, block, or whole RWA adopts low-emission routines.
              </p>
            </div>
            <span className="text-sm font-mono font-black text-emerald-300 bg-emerald-950/90 px-3 py-1 rounded-xl border border-emerald-400/40 shadow-sm self-start sm:self-auto">
              {households} Homes Active
            </span>
          </div>

          {/* Interactive Range Slider */}
          <div className="py-2">
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={households}
              onChange={(e) => setHouseholds(Number(e.target.value))}
              className="w-full h-2.5 bg-emerald-950 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none"
            />
            <div className="flex justify-between text-[10px] text-emerald-300/70 font-mono mt-1.5">
              <span>10 Homes (Wing)</span>
              <span>100 Homes (Block)</span>
              <span>250 Homes (Society)</span>
              <span>500 Homes (Mohalla)</span>
            </div>
          </div>

          {/* 3 COLLECTIVE IMPACT HERO COUNTERS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-5">
            {/* Metric 1: Total Community CO2 Prevented */}
            <div className="p-4 rounded-xl bg-black/50 border border-emerald-500/30 flex flex-col justify-between shadow-glow-emerald">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5 mb-1">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>Community CO2 Prevented</span>
              </div>
              <div className="my-1">
                <span className="text-3xl sm:text-4xl font-black font-mono text-emerald-400 tracking-tight">
                  {collectiveMetrics.totalCO2.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold text-slate-300 ml-1.5">
                  kg / month
                </span>
              </div>
              <div className="text-[10px] text-emerald-200/70 pt-1.5 border-t border-emerald-500/20">
                Combined transit switch &amp; clean cook savings
              </div>
            </div>

            {/* Metric 2: Equivalent Mature Trees Planted */}
            <div className="p-4 rounded-xl bg-black/50 border border-teal-500/30 flex flex-col justify-between shadow-glow-teal">
              <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300 flex items-center gap-1.5 mb-1">
                <TreePine className="w-4 h-4 text-teal-400" />
                <span>Trees Planted Equivalent</span>
              </div>
              <div className="my-1">
                <span className="text-3xl sm:text-4xl font-black font-mono text-teal-300 tracking-tight">
                  ~{collectiveMetrics.treesEquivalent.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold text-slate-300 ml-1.5">
                  Mature Trees
                </span>
              </div>
              <div className="text-[10px] text-teal-200/70 pt-1.5 border-t border-teal-500/20">
                Based on 21 kg CO2 absorbed per mature tree
              </div>
            </div>

            {/* Metric 3: Estimated Neighborhood PM2.5 Drop */}
            <div className="p-4 rounded-xl bg-black/50 border border-amber-500/30 flex flex-col justify-between shadow-glow-amber">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Local PM2.5 Drop (%)</span>
              </div>
              <div className="my-1">
                <span className="text-3xl sm:text-4xl font-black font-mono text-amber-400 tracking-tight">
                  -{collectiveMetrics.neighborhoodPM25Drop}%
                </span>
                <span className="text-xs font-bold text-slate-300 ml-1.5">
                  Micro-Zone Drop
                </span>
              </div>
              <div className="text-[10px] text-amber-200/70 pt-1.5 border-t border-amber-500/20">
                From zero-idling &amp; localized zero-burn compliance
              </div>
            </div>
          </div>
        </div>

        {/* 1-CLICK COMMUNITY ACTION KIT (3 TABS) */}
        <div className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-emerald-500/25">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-emerald-500/20">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
                <Share2 className="w-4 h-4 text-emerald-400" />
                <span>1-Click Community Action Kit (Ready to Copy &amp; Share)</span>
              </span>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Location-aware templates calibrated with {cityName} live AQI {currentAQI} and Golden Window {goldenWindowText}.
              </p>
            </div>

            {/* Tab Switcher */}
            <div className="flex items-center gap-1.5 bg-[#071A12] p-1 rounded-xl border border-emerald-500/25 self-start sm:self-auto overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => setActiveTab('whatsapp')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'whatsapp'
                    ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Society WhatsApp Alert
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('anti_burning')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'anti_burning'
                    ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Anti-Burning Notice
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('complaint')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === 'complaint'
                    ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Municipal Complaint
              </button>
            </div>
          </div>

          {/* Template Content Box */}
          <div className="relative rounded-xl bg-[#071A12]/90 border border-emerald-500/20 p-4 font-mono text-xs text-emerald-100 leading-relaxed whitespace-pre-wrap max-h-72 overflow-y-auto selection:bg-emerald-500 selection:text-black">
            {activeMessageText}
          </div>

          {/* Action Buttons: Copy & Share on WhatsApp */}
          <div className="mt-4 pt-3.5 border-t border-emerald-500/15 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
              <FileWarning className="w-3.5 h-3.5 text-amber-400" />
              <span>Direct 1-click broadcast for RWA secretary, society groups, and resident chats.</span>
            </span>

            <div className="flex items-center gap-2.5 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => handleCopyText('copy_template')}
                className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-xs font-bold text-emerald-200 transition-all cursor-pointer"
              >
                {copiedType === 'copy_template' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-emerald-400" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleWhatsAppShare}
                className="w-1/2 sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-emerald-950 font-black text-xs uppercase tracking-wider transition-all shadow-glow-emerald cursor-pointer"
              >
                {copiedType === 'whatsapp_share' ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-950 stroke-[3]" />
                    <span>Opening WhatsApp...</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4 text-emerald-950" />
                    <span>Copy &amp; Share on WhatsApp</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
