import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Sliders, 
  Sparkles, 
  Cigarette, 
  TrendingDown, 
  Leaf, 
  Heart, 
  Check, 
  Share2, 
  RotateCcw, 
  ShieldCheck, 
  IndianRupee, 
  Calendar, 
  Flame, 
  Wind, 
  Box, 
  Bike,
  Activity,
  Bot,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Download
} from 'lucide-react';

export default function WhatIfImpactSimulator({
  twinPlan,
  currentPM25,
  currentAQI = 312,
  selectedCityName,
  selectedMembers,
  isLoadingPlan,
  onRegenerate
}) {
  const recommendations = twinPlan?.recommendations || [];
  const riskSummary = twinPlan?.personalizedRiskSummary || '';
  const modelName = twinPlan?.modelName || 'Gemini 2.5 Flash';
  const isAiGenerated = twinPlan?.isAiGenerated;

  // Active toggles state (default first 3 recommendations ON)
  const [activeCards, setActiveCards] = useState(() => {
    if (recommendations.length > 0) {
      return recommendations.slice(0, 3).map((r) => r.id);
    }
    return ['routine-metro-ev', 'routine-golden-timing', 'indoor-merv13-hack'];
  });

  // Frequency slider state (1 to 7 days per week, default 5 days/wk)
  const [frequencies, setFrequencies] = useState(() => {
    const initial = {};
    recommendations.forEach((r, idx) => {
      initial[r.id] = idx < 2 ? 5 : 7; // commute 5 days, indoor/habits 7 days
    });
    return initial;
  });

  const [copied, setCopied] = useState(false);
  const [downloadToast, setDownloadToast] = useState(false);
  const reportCanvasRef = useRef(null);

  // Sync new recommendations (e.g. from Ghar Ka Smog Scanner or Smart Commute Comparator)
  useEffect(() => {
    if (recommendations.length > 0) {
      setActiveCards((prev) => {
        const dynamicInjected = recommendations
          .filter((r) => r.id.startsWith('room-hack-') || r.id.startsWith('commute-swap-'))
          .map((r) => r.id);
        return Array.from(new Set([...prev, ...dynamicInjected]));
      });

      setFrequencies((prev) => {
        const updated = { ...prev };
        recommendations.forEach((r) => {
          if (!updated[r.id]) {
            updated[r.id] = 7;
          }
        });
        return updated;
      });
    }
  }, [recommendations]);

  const hasRoomFixes = recommendations.some((r) => r.id.startsWith('room-hack-'));
  const hasCommuteSwap = recommendations.some((r) => r.id.startsWith('commute-swap-'));

  // Toggle single card
  const toggleCard = (id) => {
    setActiveCards((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Update frequency
  const updateFrequency = (id, days) => {
    setFrequencies((prev) => ({
      ...prev,
      [id]: Number(days)
    }));
  };

  const enableAll = () => {
    setActiveCards(recommendations.map((r) => r.id));
  };

  const resetAll = () => {
    setActiveCards([]);
  };

  // Real-Time Dynamic & Animated Calculations based on active cards and frequencies
  const computedMetrics = useMemo(() => {
    let totalCigarettesAvoided = 0;
    let totalCo2Saved = 0;
    let totalRupeesSaved = 0;
    let compoundReductionAccumulator = 0;

    recommendations.forEach((rec) => {
      if (activeCards.includes(rec.id)) {
        const freqDays = frequencies[rec.id] || 7;
        const frequencyScale = freqDays / 7;

        totalCigarettesAvoided += (rec.cigarettesAvoidedPerWeek || 0) * frequencyScale;
        totalCo2Saved += (rec.co2SavedKgPerMonth || 0) * frequencyScale;
        totalRupeesSaved += (rec.rupeesSavedPerMonth || 0) * frequencyScale;

        // Compound reduction calculation
        const effectiveRatio = ((rec.pm25ReductionPercent || 0) / 100) * frequencyScale;
        compoundReductionAccumulator = 1 - ((1 - compoundReductionAccumulator) * (1 - effectiveRatio * 0.7));
      }
    });

    const pm25ReductionPercent = Math.min(88, Math.round(compoundReductionAccumulator * 100));
    const baselineInvoluntaryPM = currentPM25 || 185;
    const simulatedInhaledPM = Math.max(15, Math.round(baselineInvoluntaryPM * (1 - pm25ReductionPercent / 100)));

    return {
      cigarettesAvoided: Number(totalCigarettesAvoided.toFixed(1)),
      pm25ReductionPercent,
      co2SavedKg: Math.round(totalCo2Saved),
      rupeesSaved: Math.round(totalRupeesSaved),
      baselinePM25: baselineInvoluntaryPM,
      simulatedPM25: simulatedInhaledPM
    };
  }, [recommendations, activeCards, frequencies, currentPM25]);

  // Group recommendations by category
  const categories = [
    { title: 'Low-Emission Daily Routines', tag: 'Mobility & Exposure Windows', icon: Bike },
    { title: 'Indoor Air Quality Hacks', tag: 'Mechanical & Airflow Hacks', icon: Box },
    { title: 'Sustainable Alternatives', tag: 'Combustion Elimination', icon: Flame }
  ];

  const handleCopyPrescription = () => {
    const text = `VayuTwin AI — Personalized Clean-Air Prescription for ${selectedCityName}:
• Risk Summary: ${riskSummary}
• Toxic Smoke Avoided: ~${computedMetrics.cigarettesAvoided} Cigarettes / week
• Indoor PM2.5 Cleaner By: -${computedMetrics.pm25ReductionPercent}% (${computedMetrics.baselinePM25} → ${computedMetrics.simulatedPM25} µg/m³)
• Carbon Footprint Cut: ${computedMetrics.co2SavedKg} kg CO2 / month
• Monthly Wallet Savings: ₹${computedMetrics.rupeesSaved.toLocaleString('en-IN')} / month
Active Routines: ${activeCards.map((id) => recommendations.find((r) => r.id === id)?.title).filter(Boolean).join('; ')}
Engine: ${modelName}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Draw 800x450 dark-emerald & gold Family Clean-Air Report Card onto off-screen canvas & download PNG
  const handleDownloadReportCard = () => {
    const canvas = reportCanvasRef.current || document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const drawRoundRect = (x, y, w, h, r) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    };

    const truncateText = (text, maxW) => {
      if (ctx.measureText(text).width <= maxW) return text;
      let trimmed = text;
      while (trimmed.length > 0 && ctx.measureText(`${trimmed}…`).width > maxW) {
        trimmed = trimmed.slice(0, -1);
      }
      return `${trimmed}…`;
    };

    // 1. Deep Forest-Green & Emerald Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, 800, 450);
    bgGrad.addColorStop(0, '#04120C');
    bgGrad.addColorStop(0.55, '#071A12');
    bgGrad.addColorStop(1, '#0C2D1F');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 800, 450);

    // Subtle radial emerald & gold glow
    const glow1 = ctx.createRadialGradient(690, 70, 10, 690, 70, 260);
    glow1.addColorStop(0, 'rgba(16, 185, 129, 0.18)');
    glow1.addColorStop(1, 'rgba(16, 185, 129, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, 800, 450);

    const glow2 = ctx.createRadialGradient(130, 390, 10, 130, 390, 220);
    glow2.addColorStop(0, 'rgba(245, 158, 11, 0.12)');
    glow2.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 800, 450);

    // Outer card border (emerald + inner gold hairline)
    drawRoundRect(12, 12, 776, 426, 18);
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawRoundRect(18, 18, 764, 414, 14);
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.28)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 2. Header Row
    ctx.fillStyle = '#FBBF24';
    ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText('FAMILY CLEAN-AIR REPORT CARD', 36, 46);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 22px system-ui, -apple-system, Segoe UI, sans-serif';
    ctx.fillText('VayuTwin AI — Clean-Air Action Plan', 36, 74);

    // City & Live US AQI Pill on Top Right
    const aqiLabel = `${selectedCityName.toUpperCase()}  •  US AQI ${currentAQI}`;
    ctx.font = '700 13px ui-monospace, SFMono-Regular, Menlo, monospace';
    const badgeW = Math.min(285, Math.max(185, ctx.measureText(aqiLabel).width + 34));
    const badgeX = 764 - badgeW;
    drawRoundRect(badgeX, 34, badgeW, 38, 19);
    ctx.fillStyle = 'rgba(245, 158, 11, 0.16)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#FDE68A';
    ctx.textAlign = 'center';
    ctx.fillText(aqiLabel, badgeX + badgeW / 2, 58);
    ctx.textAlign = 'left';

    // Divider
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(36, 94);
    ctx.lineTo(764, 94);
    ctx.stroke();

    // 3. 4 Metric KPI Boxes
    const metrics = [
      {
        label: 'WEEKLY CIGS AVOIDED',
        value: `~${computedMetrics.cigarettesAvoided}`,
        sub: 'Cigarettes / week',
        accent: '#FBBF24',
        border: 'rgba(251, 191, 36, 0.45)'
      },
      {
        label: 'INDOOR PM2.5 DROP',
        value: `-${computedMetrics.pm25ReductionPercent}%`,
        sub: `${computedMetrics.baselinePM25} -> ${computedMetrics.simulatedPM25} ug/m3`,
        accent: '#34D399',
        border: 'rgba(52, 211, 153, 0.45)'
      },
      {
        label: 'MONTHLY CO2 SAVED',
        value: `${computedMetrics.co2SavedKg} kg`,
        sub: 'CO2 prevented / mo',
        accent: '#2DD4BF',
        border: 'rgba(45, 212, 191, 0.45)'
      },
      {
        label: 'WALLET SAVINGS',
        value: `₹${computedMetrics.rupeesSaved.toLocaleString('en-IN')}`,
        sub: 'Rupees saved / mo',
        accent: '#FDE047',
        border: 'rgba(250, 204, 21, 0.45)'
      }
    ];

    const boxW = 170;
    const gap = 16;
    const startX = 36;
    const boxY = 112;
    const boxH = 118;

    metrics.forEach((m, idx) => {
      const x = startX + idx * (boxW + gap);
      drawRoundRect(x, boxY, boxW, boxH, 12);
      ctx.fillStyle = 'rgba(4, 18, 12, 0.85)';
      ctx.fill();
      ctx.strokeStyle = m.border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = m.accent;
      ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(m.label, x + 14, boxY + 26);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 30px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillText(m.value, x + 14, boxY + 70);

      ctx.fillStyle = '#A7F3D0';
      ctx.font = '600 11px system-ui, -apple-system, Segoe UI, sans-serif';
      ctx.fillText(m.sub, x + 14, boxY + 98);
    });

    // 4. Top 3 Active Habits Panel
    const habitsY = 248;
    const habitsH = 144;
    drawRoundRect(36, habitsY, 728, habitsH, 12);
    ctx.fillStyle = 'rgba(13, 46, 32, 0.65)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
    ctx.lineWidth = 1.25;
    ctx.stroke();

    ctx.fillStyle = '#FBBF24';
    ctx.font = '700 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(
      `TOP ACTIVE HABITS (${activeCards.length} OF ${recommendations.length} APPLIED)`,
      54,
      habitsY + 26
    );

    const activeHabitsList = recommendations.filter((r) => activeCards.includes(r.id)).slice(0, 3);

    if (activeHabitsList.length === 0) {
      ctx.fillStyle = '#CBD5E1';
      ctx.font = '500 14px system-ui, -apple-system, Segoe UI, sans-serif';
      ctx.fillText('Toggle habits ON inside VayuTwin AI to populate your active lung protection plan.', 54, habitsY + 74);
    } else {
      activeHabitsList.forEach((habit, idx) => {
        const rowY = habitsY + 56 + idx * 32;
        // Gold bullet pill
        drawRoundRect(54, rowY - 13, 18, 18, 9);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
        ctx.fill();
        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = '#FDE047';
        ctx.font = '700 11px system-ui, sans-serif';
        ctx.fillText(`${idx + 1}`, 60, rowY);

        ctx.fillStyle = '#F8FAFC';
        ctx.font = '700 14px system-ui, -apple-system, Segoe UI, sans-serif';
        const lineText = truncateText(`${habit.title} — ${habit.actionStep}`, 650);
        ctx.fillText(lineText, 82, rowY);
      });
    }

    // 5. Footer Strip
    ctx.fillStyle = '#6EE7B7';
    ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.fillText(
      `Urban Air & Lung Digital Twin • ${selectedCityName} Live Telemetry`,
      36,
      418
    );

    ctx.fillStyle = '#94A3B8';
    ctx.textAlign = 'right';
    ctx.fillText('VayuTwin AI • Gemini 2.5 Flash • Berkeley Earth', 764, 418);
    ctx.textAlign = 'left';

    // Trigger PNG download
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = 'VayuTwin-CleanAir-Card.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadToast(true);
    setTimeout(() => setDownloadToast(false), 3200);
  };

  return (
    <section id="gemini-action-engine" className="scroll-mt-32 relative overflow-hidden rounded-2xl glass-card border border-emerald-500/25 p-5 sm:p-7 text-white shadow-2xl transition-all duration-300">
      {/* Ambient background glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Module Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-emerald-500/15">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>Module 3: Gemini AI Action Engine &amp; Digital Twin Simulator</span>
            <span className="text-white/30">•</span>
            <span className="text-[11px] font-mono text-emerald-200">
              {modelName}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
            Your Lung &amp; Climate Digital Twin Hero Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/70 mt-0.5">
            Real-time interactive What-If simulation: toggle habit swaps and adjust weekly frequency to scale your bio-yield.
          </p>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto bg-black/40 p-1.5 rounded-xl border border-emerald-500/20 text-xs">
          <button
            type="button"
            onClick={enableAll}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-emerald-300 hover:bg-emerald-900/40 transition-colors cursor-pointer"
          >
            Enable All (6/6)
          </button>
          <span className="text-white/20">|</span>
          <button
            type="button"
            onClick={resetAll}
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="pt-6 space-y-6">
        {/* Personalized Risk Summary Banner (Gemini AI output) */}
        {riskSummary && (
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-[#0F2E20]/80 to-black/70 border border-emerald-400/35 shadow-glow-emerald flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 mt-0.5 flex-shrink-0">
                <Bot className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold font-mono uppercase tracking-wider text-emerald-300">
                    AI Personalized Biological Risk Assessment
                  </span>
                  <span className="text-[10px] px-2 py-0.2 rounded-full bg-emerald-400/20 text-emerald-200 border border-emerald-400/30 font-semibold font-mono">
                    {modelName}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                  {riskSummary}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* STICKY / PROMINENT HERO SCORECARD WITH ANIMATED COUNTERS */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#0D2E20]/90 via-[#0A2419]/90 to-black/80 border border-emerald-400/40 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-5 border-b border-emerald-500/20">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></div>
              <h3 className="text-sm sm:text-base font-extrabold uppercase tracking-wider text-emerald-200 flex items-center gap-2">
                <span>Your Lung &amp; Climate Digital Twin Scorecard</span>
              </h3>
            </div>
            <span className="text-xs font-mono text-emerald-300/80 bg-emerald-950/80 px-2.5 py-1 rounded-lg border border-emerald-500/30 self-start sm:self-auto">
              {activeCards.length} of {recommendations.length} Recommendations Applied
            </span>
          </div>

          {hasRoomFixes && (
            <div className="mb-4 p-2.5 rounded-xl bg-teal-950/50 border border-teal-400/40 flex items-center justify-between text-xs text-teal-200 animate-fade-in shadow-glow-teal">
              <span className="flex items-center gap-2 font-bold">
                <Sparkles className="w-4 h-4 text-teal-300" />
                <span>Ghar Ka Smog Scanner Room Fixes Active in Scorecard!</span>
              </span>
              <span className="text-[10px] font-mono font-bold bg-teal-400/20 text-teal-200 px-2.5 py-0.5 rounded-full border border-teal-400/30">
                +3 Room Hotspots Mitigated
              </span>
            </div>
          )}

          {hasCommuteSwap && (
            <div className="mb-4 p-2.5 rounded-xl bg-emerald-950/60 border border-emerald-400/40 flex items-center justify-between text-xs text-emerald-200 animate-fade-in shadow-glow-emerald">
              <span className="flex items-center gap-2 font-bold">
                <Bike className="w-4 h-4 text-emerald-300" />
                <span>Smart Commute Alternative Applied to Scorecard!</span>
              </span>
              <span className="text-[10px] font-mono font-bold bg-emerald-400/20 text-emerald-200 px-2.5 py-0.5 rounded-full border border-emerald-400/30">
                Commute Savings Active
              </span>
            </div>
          )}

          {/* 4 BOLD ANIMATED SCORECARD COUNTERS */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {/* Counter 1: Toxic Smoke Avoided */}
            <div className="p-4 rounded-xl bg-black/50 border border-amber-500/30 flex flex-col justify-between shadow-glow-amber">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300/90 flex items-center gap-1.5 mb-1">
                <Cigarette className="w-4 h-4 text-amber-400" />
                <span>Toxic Smoke Avoided</span>
              </div>
              <div className="my-1">
                <span className="text-3xl sm:text-4xl font-black font-mono text-amber-400 tracking-tight">
                  ~{computedMetrics.cigarettesAvoided}
                </span>
                <span className="text-[11px] text-amber-200/80 font-bold block mt-0.5">
                  Cigarettes / week
                </span>
              </div>
              <div className="text-[10px] text-slate-300 pt-1.5 border-t border-amber-500/20">
                Alveolar particulate mass averted
              </div>
            </div>

            {/* Counter 2: Indoor Air Cleaner By */}
            <div className="p-4 rounded-xl bg-black/50 border border-emerald-500/30 flex flex-col justify-between shadow-glow-emerald">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/90 flex items-center gap-1.5 mb-1">
                <TrendingDown className="w-4 h-4 text-emerald-400" />
                <span>Indoor Air Cleaner By</span>
              </div>
              <div className="my-1">
                <span className="text-3xl sm:text-4xl font-black font-mono text-emerald-400 tracking-tight">
                  -{computedMetrics.pm25ReductionPercent}%
                </span>
                <span className="text-[11px] text-emerald-200/80 font-bold block mt-0.5">
                  PM2.5 Reduction
                </span>
              </div>
              <div className="text-[10px] text-slate-300 pt-1.5 border-t border-emerald-500/20">
                Mechanical filtration + source seal
              </div>
            </div>

            {/* Counter 3: Carbon Footprint Cut */}
            <div className="p-4 rounded-xl bg-black/50 border border-teal-500/30 flex flex-col justify-between shadow-glow-teal">
              <div className="text-[11px] font-bold uppercase tracking-wider text-teal-300/90 flex items-center gap-1.5 mb-1">
                <Leaf className="w-4 h-4 text-teal-400" />
                <span>Carbon Footprint Cut</span>
              </div>
              <div className="my-1">
                <span className="text-3xl sm:text-4xl font-black font-mono text-teal-300 tracking-tight">
                  {computedMetrics.co2SavedKg}
                </span>
                <span className="text-[11px] text-teal-200/80 font-bold block mt-0.5">
                  kg CO2 / month
                </span>
              </div>
              <div className="text-[10px] text-slate-300 pt-1.5 border-t border-teal-500/20">
                Low-emission commute &amp; clean cook
              </div>
            </div>

            {/* Counter 4: Wallet Savings */}
            <div className="p-4 rounded-xl bg-black/50 border border-emerald-400/30 flex flex-col justify-between shadow-glow-emerald">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-200 flex items-center gap-1.5 mb-1">
                <IndianRupee className="w-4 h-4 text-emerald-400" />
                <span>Wallet Savings</span>
              </div>
              <div className="my-1">
                <span className="text-3xl sm:text-4xl font-black font-mono text-emerald-300 tracking-tight">
                  ₹{computedMetrics.rupeesSaved.toLocaleString('en-IN')}
                </span>
                <span className="text-[11px] text-emerald-200/80 font-bold block mt-0.5">
                  Rupees / month
                </span>
              </div>
              <div className="text-[10px] text-slate-300 pt-1.5 border-t border-emerald-500/20">
                Fuel, LPG refills &amp; healthcare costs
              </div>
            </div>
          </div>

          {/* 'BEFORE VS. AFTER' LUNG EXPOSURE VISUAL BAR */}
          <div className="p-4 sm:p-5 rounded-xl bg-black/60 border border-emerald-500/25">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                  Before vs. After Lung Exposure Simulation
                </span>
              </div>
              <div className="text-xs font-mono">
                <span className="text-red-400 font-bold">{computedMetrics.baselinePM25} µg/m³</span>
                <span className="text-slate-400 mx-1.5">→</span>
                <span className="text-emerald-400 font-bold">{computedMetrics.simulatedPM25} µg/m³</span>
                <span className="text-emerald-300/80 ml-1.5 font-semibold">
                  (-{computedMetrics.pm25ReductionPercent}% cleaner)
                </span>
              </div>
            </div>

            {/* Comparison Bars */}
            <div className="space-y-3">
              {/* Baseline Exposure Bar */}
              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span className="font-semibold text-rose-300 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    Baseline Exposure (Without Mitigations):
                  </span>
                  <span className="font-mono text-red-300 font-bold">
                    Severe Risk ({computedMetrics.baselinePM25} µg/m³)
                  </span>
                </div>
                <div className="h-3.5 bg-black/60 rounded-full overflow-hidden border border-red-500/30 p-0.5">
                  <div 
                    style={{ width: '100%' }}
                    className="h-full bg-gradient-to-r from-orange-500 via-red-500 to-rose-600 rounded-full shadow-glow-red"
                  />
                </div>
              </div>

              {/* Simulated Digital Twin Exposure Bar */}
              <div>
                <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                  <span className="font-semibold text-emerald-300 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-glow-emerald"></span>
                    Simulated Twin Exposure (With {activeCards.length} Active Swaps):
                  </span>
                  <span className="font-mono text-emerald-300 font-bold">
                    Protected Zone ({computedMetrics.simulatedPM25} µg/m³)
                  </span>
                </div>
                <div className="h-3.5 bg-black/60 rounded-full overflow-hidden border border-emerald-500/40 p-0.5">
                  <div 
                    style={{ width: `${Math.max(12, 100 - computedMetrics.pm25ReductionPercent)}%` }}
                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full shadow-glow-emerald transition-all duration-500"
                  />
                </div>
              </div>
            </div>

            <div className="mt-3 pt-2.5 border-t border-white/5 flex flex-wrap items-center justify-between text-[11px] text-slate-300 gap-2">
              <span className="text-emerald-200/90 font-medium">
                ✓ Reduces daily deep alveolar deposition from {Math.round(computedMetrics.baselinePM25 * 0.75 * 12)} to {Math.round(computedMetrics.simulatedPM25 * 12)} µg/day.
              </span>
              <span className="font-mono text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/25">
                Biological Stress Score: Low
              </span>
            </div>
          </div>
        </div>

        {/* 6 AI RECOMMENDATIONS GROUPED BY CATEGORY */}
        <div className="space-y-6">
          {categories.map((cat) => {
            const catCards = recommendations.filter((r) => r.category === cat.title);
            if (catCards.length === 0) return null;
            const CatIcon = cat.icon;

            return (
              <div key={cat.title} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      <CatIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
                        {cat.title}
                      </h4>
                      <p className="text-[11px] text-emerald-200/60 font-medium">
                        {cat.tag}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-300/70 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
                    {catCards.filter((c) => activeCards.includes(c.id)).length} of {catCards.length} Active
                  </span>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {catCards.map((card) => {
                    const isActive = activeCards.includes(card.id);
                    const freq = frequencies[card.id] || 7;
                    const scale = freq / 7;

                    // Scaled values for card badges
                    const scaledCigs = (card.cigarettesAvoidedPerWeek * scale).toFixed(1);
                    const scaledReduction = Math.round(card.pm25ReductionPercent * scale);
                    const scaledCo2 = Math.round(card.co2SavedKgPerMonth * scale);
                    const scaledRupees = Math.round(card.rupeesSavedPerMonth * scale);

                    return (
                      <div
                        key={card.id}
                        className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${
                          isActive
                            ? 'bg-gradient-to-br from-[#0F2E20]/90 via-[#0A2419]/90 to-black/70 border-emerald-400 shadow-glow-emerald scale-[1.008]'
                            : 'bg-emerald-950/20 border-white/10 hover:border-emerald-500/30 opacity-75'
                        }`}
                      >
                        <div>
                          {/* Card Top: Title & Toggle Switch */}
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <div>
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                                {card.category}
                              </span>
                              <h5 className="text-sm sm:text-base font-bold text-white mt-1.5 leading-snug">
                                {card.title}
                              </h5>
                            </div>

                            {/* Interactive Toggle Switch */}
                            <button
                              type="button"
                              onClick={() => toggleCard(card.id)}
                              className={`flex-shrink-0 flex items-center rounded-full p-1 transition-colors cursor-pointer w-12 h-6.5 ${
                                isActive ? 'bg-emerald-500 shadow-glow-emerald' : 'bg-slate-700'
                              }`}
                              title={isActive ? 'Deactivate habit' : 'Activate in routine'}
                            >
                              <div
                                className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform transition-transform ${
                                  isActive ? 'translate-x-5.5' : 'translate-x-0'
                                }`}
                              />
                            </button>
                          </div>

                          {/* Practical Action Step */}
                          <div className="p-3 rounded-xl bg-black/40 border border-white/5 my-2.5 text-xs text-emerald-100 leading-relaxed font-medium">
                            <span className="text-emerald-300 font-bold block mb-0.5">Practical Action Step:</span>
                            {card.actionStep}
                          </div>

                          {/* Direct Impact Explanation */}
                          <p className="text-xs text-slate-300 leading-relaxed mb-3">
                            <strong className="text-white">Direct Lung &amp; Climate Impact: </strong>
                            {card.directImpactExplanation}
                          </p>
                        </div>

                        <div>
                          {/* Frequency Slider (1 to 7 days/week) */}
                          <div className="pt-2 pb-3 border-t border-white/10">
                            <div className="flex justify-between items-center mb-1">
                              <label className="text-[11px] font-semibold text-slate-300 flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                                <span>Habit Frequency:</span>
                              </label>
                              <span className="text-[11px] font-mono font-bold text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                                {freq} {freq === 1 ? 'day' : 'days'} / week
                              </span>
                            </div>
                            <input
                              type="range"
                              min="1"
                              max="7"
                              step="1"
                              value={freq}
                              disabled={!isActive}
                              onChange={(e) => updateFrequency(card.id, e.target.value)}
                              className={`w-full h-1.5 bg-emerald-950 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none ${
                                !isActive ? 'opacity-40 cursor-not-allowed' : ''
                              }`}
                            />
                          </div>

                          {/* Scaled Impact Metric Chips */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-2 border-t border-white/5 text-[10px] font-mono text-center">
                            <div className="p-1.5 rounded-lg bg-amber-950/30 border border-amber-500/20 text-amber-300 font-bold">
                              -{scaledCigs} Cigs/wk
                            </div>
                            <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 font-bold">
                              -{scaledReduction}% PM2.5
                            </div>
                            <div className="p-1.5 rounded-lg bg-teal-950/30 border border-teal-500/20 text-teal-300 font-bold">
                              +{scaledCo2} kg CO2
                            </div>
                            <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-200 font-bold">
                              ₹{scaledRupees}/mo
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Bar: Export / Copy Prescription */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl bg-black/40 border border-emerald-500/20">
          <div>
            <div className="text-xs font-bold text-white flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Personalized Digital Twin Prescription Active</span>
            </div>
            <div className="text-[11px] text-emerald-200/70">
              Calibrated for {selectedCityName} with {activeCards.length} active lifestyle interventions.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            {onRegenerate && (
              <button
                type="button"
                onClick={onRegenerate}
                disabled={isLoadingPlan}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition-all cursor-pointer"
              >
                <Zap className={`w-3.5 h-3.5 ${isLoadingPlan ? 'animate-spin' : ''}`} />
                <span>Re-Synthesize</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleDownloadReportCard}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500/20 via-emerald-500/25 to-amber-500/20 hover:from-amber-400/30 hover:to-emerald-400/35 border border-amber-400/50 text-amber-200 font-extrabold text-xs transition-all shadow-[0_0_16px_rgba(251,191,36,0.22)] hover:shadow-[0_0_24px_rgba(251,191,36,0.35)] cursor-pointer"
            >
              <Download className="w-4 h-4 text-amber-300" />
              <span>Download Scorecard (PNG)</span>
            </button>

            <button
              type="button"
              onClick={handleCopyPrescription}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-xs transition-all shadow-glow-emerald cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>Prescription Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>Copy Twin Prescription</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Off-screen HTML5 Canvas for 800x450 Family Clean-Air Report Card */}
      <canvas ref={reportCanvasRef} width={800} height={450} className="hidden" aria-hidden="true" />

      {/* Confirmation Toast */}
      {downloadToast && (
        <div
          role="status"
          className="fixed bottom-24 left-1/2 -translate-x-1/2 sm:left-6 sm:translate-x-0 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#071A12]/95 border border-amber-400/50 text-amber-100 text-xs font-bold shadow-[0_10px_30px_rgba(0,0,0,0.65),0_0_18px_rgba(251,191,36,0.28)] backdrop-blur-xl"
        >
          <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
          <span>Saved VayuTwin-CleanAir-Card.png!</span>
        </div>
      )}
    </section>
  );
}
