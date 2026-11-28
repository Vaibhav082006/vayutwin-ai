import React, { useState } from 'react';
import { KeyRound, Check, X, Eye, EyeOff, Sparkles, ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react';
import { getGeminiApiKey, saveGeminiApiKey } from '../services/geminiService';

export default function AIKeyModal({ isOpen, onClose, onKeySaved }) {
  if (!isOpen) return null;

  const currentKey = getGeminiApiKey();
  const [keyInput, setKeyInput] = useState(currentKey);
  const [showKey, setShowKey] = useState(false);
  const [isSavedNotice, setIsSavedNotice] = useState(false);

  const handleSave = () => {
    saveGeminiApiKey(keyInput);
    setIsSavedNotice(true);
    if (onKeySaved) onKeySaved(keyInput.trim());
    setTimeout(() => {
      setIsSavedNotice(false);
      onClose();
    }, 900);
  };

  const handleClear = () => {
    saveGeminiApiKey('');
    setKeyInput('');
    if (onKeySaved) onKeySaved('');
  };

  const isConfigured = Boolean(currentKey && currentKey.length > 5);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-lg rounded-2xl glass-card border border-emerald-500/30 shadow-2xl p-5 sm:p-7 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-emerald-500/20">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 shadow-glow-emerald">
              <KeyRound className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white">
                  Gemini AI Key Setup
                </h3>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                  isConfigured 
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30 font-bold' 
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/30 font-bold'
                }`}>
                  {isConfigured ? 'Active Key' : 'Fallback Engine Ready'}
                </span>
              </div>
              <p className="text-xs text-emerald-200/70">
                Powers real-time Gemini 2.5 Flash lung twin generation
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

        {/* Modal Body */}
        <div className="py-4 space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            Enter your <strong>Google Gemini API Key</strong> to connect directly to <strong>Gemini 2.5 Flash</strong> via native client fetch. If left empty, VayuTwin AI automatically activates its calibrated local digital twin engine so judges and users experience full functionality without needing a key.
          </p>

          {/* Key Input Box */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-emerald-300/90 flex items-center justify-between">
              <span>Gemini API Key</span>
              <a 
                href="https://aistudio.google.com/app/apikey" 
                target="_blank" 
                rel="noreferrer"
                className="text-emerald-400 hover:underline flex items-center gap-1 text-[11px] font-normal lowercase"
              >
                <span>Get a free key at Google AI Studio</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </label>

            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                placeholder="AIzaSy..."
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                className="w-full pl-3.5 pr-10 py-2.5 rounded-xl glass-input text-xs sm:text-sm text-white placeholder-emerald-200/40 font-mono focus:ring-2 focus:ring-emerald-400/40"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1"
                title={showKey ? 'Hide key' : 'Show key'}
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Fallback Notice */}
          <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 flex items-start gap-2.5 text-xs text-emerald-200">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div className="leading-relaxed text-[11px]">
              <strong>Zero-Error Guarantee:</strong> If no key is set or if rate-limited, the system falls back seamlessly to location-specific, realistic Indian winter-smog synthesis. Key is saved locally in your browser’s <code>localStorage</code>.
            </div>
          </div>

          {isSavedNotice && (
            <div className="p-2.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold text-center flex items-center justify-center gap-1.5 animate-fade-in">
              <Check className="w-4 h-4 text-emerald-400 stroke-[3]" />
              <span>Key Saved Successfully!</span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-emerald-500/20 flex items-center justify-between">
          <button
            type="button"
            onClick={handleClear}
            className="text-xs text-rose-300/80 hover:text-rose-200 transition-colors"
          >
            Clear Stored Key
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-500/20 text-xs font-semibold text-slate-300"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs transition-all shadow-glow-emerald"
            >
              Save &amp; Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
