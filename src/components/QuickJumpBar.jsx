import React, { useState, useEffect } from 'react';
import { Compass, Activity, Camera, Users, Zap } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'smog-radar-section', label: 'Live Smog Radar', icon: Activity },
  { id: 'choice-comparator-section', label: 'Choice Comparator', icon: Compass },
  { id: 'gemini-action-engine', label: 'Digital Twin', icon: Zap },
  { id: 'room-scanner-section', label: 'AI Room Scanner', icon: Camera },
  { id: 'community-shield-section', label: 'RWA Community Shield', icon: Users }
];

export default function QuickJumpBar() {
  const [activeId, setActiveId] = useState('smog-radar-section');

  useEffect(() => {
    const handleScroll = () => {
      const scrollOffset = window.scrollY + 180;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollOffset >= top) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleJump = (id) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Section quick navigation"
      className="backdrop-blur-xl bg-[#071A12]/80 border-b border-emerald-500/20"
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-6 py-2">
        <div className="flex items-center gap-2 overflow-x-auto timeline-scroll no-scrollbar">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-300/60 hidden md:inline-flex items-center gap-1 pr-2 border-r border-emerald-500/20 flex-shrink-0">
            Jump To
          </span>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all cursor-pointer flex-shrink-0 ${
                  isActive
                    ? 'bg-emerald-500/25 border-emerald-400/60 text-emerald-100 shadow-[0_0_12px_rgba(16,185,129,0.28)]'
                    : 'bg-[#0F2E20]/55 hover:bg-[#0F2E20]/90 border-emerald-500/20 hover:border-emerald-400/40 text-emerald-200/80 hover:text-white'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-300' : 'text-emerald-400/80'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
