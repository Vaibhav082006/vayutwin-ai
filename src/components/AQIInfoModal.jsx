import React from 'react';
import { X, Layers, Cigarette, Sun, Wind, Flame, ShieldCheck } from 'lucide-react';

export default function AQIInfoModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const aqiCategories = [
    { range: '0 – 50', label: 'Good', color: 'text-emerald-400', bg: 'bg-emerald-500/20 border-emerald-500/30', desc: 'Minimal risk; clean pristine ambient air.' },
    { range: '51 – 100', label: 'Moderate', color: 'text-teal-400', bg: 'bg-teal-500/20 border-teal-500/30', desc: 'Acceptable; sensitive individuals experience mild irritation.' },
    { range: '101 – 200', label: 'Poor / Unhealthy', color: 'text-amber-400', bg: 'bg-amber-500/20 border-amber-500/30', desc: 'Airway discomfort to children, asthma patients, and active runners.' },
    { range: '201 – 300', label: 'Very Poor', color: 'text-orange-400', bg: 'bg-orange-500/20 border-orange-500/30', desc: 'Widespread respiratory fatigue; triggers bronchial reactivity.' },
    { range: '301 – 400', label: 'Severe', color: 'text-red-400', bg: 'bg-red-500/20 border-red-500/30', desc: 'Healthy adults experience stamina drop; serious risk for heart/lung patients.' },
    { range: '401 – 500+', label: 'Hazardous', color: 'text-rose-400', bg: 'bg-rose-500/20 border-rose-500/30', desc: 'Emergency atmospheric conditions. Strict bio-respiratory defense required.' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl glass-card border border-emerald-500/30 shadow-2xl p-5 sm:p-7 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                VayuTwin AI — Scientific Foundation
              </h3>
              <p className="text-xs text-emerald-200/70">
                Atmospheric Inversion Physics, Berkeley Model &amp; Indoor Combustion
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/20 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-4 space-y-4 text-xs text-slate-200 leading-relaxed">
          {/* Card 1: Cigarette Equivalence */}
          <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-500/30">
            <div className="flex items-center gap-2 font-bold text-amber-300 text-sm mb-1.5">
              <Cigarette className="w-4 h-4 text-amber-400" />
              The Berkeley Earth Cigarette Equivalence Model
            </div>
            <p className="text-slate-300">
              Formulated by atmospheric physicists Richard &amp; Elizabeth Muller, breathing <strong>22 µg/m³ of PM2.5 for 24 hours</strong> transfers roughly the same mass of carcinogenic aerosols and reactive chemicals into the pulmonary capillaries as <strong>smoking 1 cigarette</strong>. When Delhi or Lucknow hits 220 µg/m³, every resident (including infants) passively inhales the particulate equivalent of ~10 cigarettes daily.
            </p>
          </div>

          {/* Card 2: Golden Clean-Air Window */}
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30">
            <div className="flex items-center gap-2 font-bold text-emerald-300 text-sm mb-1.5">
              <Sun className="w-4 h-4 text-emerald-400" />
              The Golden Clean-Air Window &amp; Inversion Layer
            </div>
            <p className="text-slate-300">
              At night and during early morning (6–10 AM), rapid radiational cooling chills the ground air, forming a dense cold layer trapped beneath warmer air aloft (temperature inversion). Ground-level smog cannot escape vertically. In the afternoon (typically 1–4 PM), solar radiation heats the Earth&apos;s surface, breaking the inversion cap and dispersing pollutants. This creates a predictable <strong>Golden Clean-Air Window</strong> where outdoor PM2.5 can be 50–70% lower than the morning peak.
            </p>
          </div>

          {/* Card 3: AQI Categories */}
          <div>
            <div className="font-bold uppercase tracking-wider text-emerald-300 text-[11px] mb-2.5">
              Air Quality Index (AQI) Reference Scales
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {aqiCategories.map((item) => (
                <div key={item.range} className={`p-2.5 rounded-lg border ${item.bg}`}>
                  <div className="flex items-center justify-between font-mono font-bold">
                    <span className={item.color}>{item.label}</span>
                    <span className="text-[11px] text-slate-300">{item.range}</span>
                  </div>
                  <p className="text-[11px] text-slate-300/80 mt-1 leading-snug">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-emerald-500/20 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs transition-colors"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
}
