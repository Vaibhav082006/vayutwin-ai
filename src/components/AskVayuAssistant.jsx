import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Mic, 
  MicOff, 
  Volume2, 
  Send, 
  Sparkles, 
  Check, 
  Copy 
} from 'lucide-react';
import { askVayuChat } from '../services/geminiService';

export default function AskVayuAssistant({
  cityName = 'Delhi NCR',
  currentAQI = 312,
  currentPM25 = 185,
  goldenWindowText = '01:00 PM – 04:00 PM',
  selectedMembers = ['kids', 'asthma']
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Namaste! I am Vayu, your bilingual air quality companion for ${cityName} (AQI ${currentAQI}). Ask me anything in Hindi, Hinglish, or English. Tap a starter below or speak into the mic!`,
      time: 'Just now'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechError, setSpeechError] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Clean up speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // 3 One-Tap Starter Chips
  const starterChips = [
    'Kya aaj bachhon ka park jaana safe hai?',
    'Best low-cost mask & indoor air hack?',
    'How to protect elderly with asthma today?'
  ];

  // Browser SpeechRecognition
  const startListening = () => {
    const SpeechRecognition = typeof window !== 'undefined' 
      ? (window.SpeechRecognition || window.webkitSpeechRecognition) 
      : null;

    if (!SpeechRecognition) {
      setSpeechError('Voice recognition not supported in this browser. Please type below.');
      setTimeout(() => setSpeechError(null), 4000);
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'hi-IN'; // Handles Hindi, Hinglish & English
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setIsListening(true);
        setSpeechError(null);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputQuery(transcript);
        setIsListening(false);
        handleSendQuery(transcript);
      };

      recognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        setIsListening(false);
        if (event.error !== 'no-speech') {
          setSpeechError(`Voice error: ${event.error}. Please type below.`);
          setTimeout(() => setSpeechError(null), 4000);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e) {
      console.warn('Speech recognition start failed:', e);
      setIsListening(false);
    }
  };

  // Send query to Gemini 2.5 Flash
  const handleSendQuery = async (queryText) => {
    const textToSend = (queryText || inputQuery).trim();
    if (!textToSend || isLoading) return;

    setInputQuery('');
    setSpeechError(null);

    // Add user message
    const userMsgId = `user-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: userMsgId,
        role: 'user',
        text: textToSend,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
      }
    ]);

    setIsLoading(true);

    try {
      const reply = await askVayuChat({
        question: textToSend,
        cityName,
        currentAQI,
        currentPM25,
        goldenWindowText,
        selectedMembers
      });

      const assistantMsgId = `assistant-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: assistantMsgId,
          role: 'assistant',
          text: reply,
          time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
        }
      ]);
    } catch (err) {
      console.error('Chat error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Text-to-speech Read Aloud for elderly users
  const handleReadAloud = (text) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      alert('Text-to-speech not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.93; // Slower rate for clear elderly comprehension
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyMessage = (id, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <>
      {/* FLOATING TRIGGER BUTTON (BOTTOM RIGHT) */}
      <div className="fixed bottom-5 right-5 z-40">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 p-[1.5px] focus:outline-none shadow-glow-emerald hover:shadow-2xl transition-all hover:scale-[1.04] active:scale-[0.98] cursor-pointer"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#071A12] text-white">
            <div className="relative">
              <MessageSquare className="w-5 h-5 text-emerald-400" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
            </div>
            <div className="text-left hidden xs:block">
              <div className="text-xs font-black tracking-tight text-white flex items-center gap-1">
                <span>Ask Vayu</span>
                <Sparkles className="w-3 h-3 text-emerald-400" />
              </div>
              <div className="text-[10px] text-emerald-200/80 font-mono">
                Bilingual Voice AI
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* DOCKED / FLOATING ASSISTANT MODAL PANEL */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[82vh] flex flex-col rounded-2xl glass-card border border-emerald-400/40 shadow-2xl backdrop-blur-2xl animate-fade-in overflow-hidden">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-[#0F2E20] via-[#0A2419] to-black border-b border-emerald-500/20 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center text-emerald-300 shadow-glow-emerald">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400"></span>
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                  <span>Ask Vayu AI</span>
                  <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-emerald-950/90 text-emerald-300 border border-emerald-500/30">
                    Bilingual
                  </span>
                </h3>
                <p className="text-[10px] text-emerald-200/70 font-mono">
                  {cityName} • Live AQI {currentAQI}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                if (typeof window !== 'undefined' && window.speechSynthesis) {
                  window.speechSynthesis.cancel();
                  setIsSpeaking(false);
                }
              }}
              className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded-lg bg-emerald-950/60 border border-emerald-500/20 cursor-pointer"
            >
              Close
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 max-h-[380px] timeline-scroll bg-[#071A12]/80">
            {messages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAssistant ? 'items-start' : 'items-end'}`}
                >
                  <div
                    className={`p-3 rounded-2xl max-w-[88%] text-xs leading-relaxed ${
                      isAssistant
                        ? 'bg-[#0F2E20] border border-emerald-500/25 text-slate-100 rounded-tl-sm shadow-sm'
                        : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-medium rounded-tr-sm shadow-glow-emerald'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Message Action Bar (Listen Read Aloud + Copy) */}
                  {isAssistant && (
                    <div className="flex items-center gap-2 mt-1.5 text-[10px] text-emerald-300/80 font-mono pl-1">
                      <button
                        type="button"
                        onClick={() => handleReadAloud(msg.text)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                          isSpeaking
                            ? 'bg-emerald-400 text-emerald-950 border-emerald-400 font-bold'
                            : 'bg-emerald-950/60 border-emerald-500/20 hover:bg-emerald-900/40 text-emerald-300'
                        }`}
                        title="Listen to advice (Read aloud for elderly)"
                      >
                        <Volume2 className="w-3 h-3" />
                        <span>{isSpeaking ? 'Stop Audio' : 'Listen (Read Aloud)'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyMessage(msg.id, msg.text)}
                        className="p-1 rounded hover:bg-emerald-950/60 text-slate-400 hover:text-white transition-colors cursor-pointer"
                        title="Copy message text"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>

                      <span className="text-slate-500">{msg.time}</span>
                    </div>
                  )}
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#0F2E20] border border-emerald-500/20 text-xs text-emerald-200 max-w-[80%] animate-pulse">
                <div className="w-3.5 h-3.5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
                <span className="font-mono text-[11px]">Vayu is formulating bilingual advice...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* 3 One-Tap Starter Chips */}
          <div className="p-3 bg-black/40 border-t border-emerald-500/15">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-300/70 mb-1.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-emerald-400" />
              <span>One-Tap Starter Questions:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {starterChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSendQuery(chip)}
                  disabled={isLoading}
                  className="text-left text-[11px] px-2.5 py-1 rounded-lg bg-[#0F2E20] hover:bg-[#14422E] border border-emerald-500/25 text-emerald-200 hover:text-white transition-all cursor-pointer leading-tight disabled:opacity-50"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Speech Error Banner if any */}
          {speechError && (
            <div className="px-3 py-1.5 bg-amber-950/60 border-t border-amber-500/30 text-[11px] text-amber-200 font-medium">
              {speechError}
            </div>
          )}

          {/* Voice Mic & Text Input Area */}
          <div className="p-3 bg-[#071A12] border-t border-emerald-500/20 flex items-center gap-2">
            {/* Glowing Voice Mic Button */}
            <button
              type="button"
              onClick={startListening}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer flex-shrink-0 ${
                isListening
                  ? 'bg-red-500 text-white border-red-400 animate-pulse shadow-glow-red'
                  : 'bg-emerald-950/80 hover:bg-emerald-900 border-emerald-400/40 text-emerald-300 shadow-glow-emerald'
              }`}
              title={isListening ? 'Listening... Tap to stop' : 'Tap to speak query'}
            >
              {isListening ? (
                <MicOff className="w-4 h-4 text-white" />
              ) : (
                <Mic className="w-4 h-4 text-emerald-400" />
              )}
            </button>

            {/* Query Input */}
            <input
              type="text"
              placeholder={isListening ? 'Listening (Boliyen)...' : 'Type or ask in Hindi/English...'}
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendQuery();
              }}
              className="flex-1 px-3 py-2 rounded-xl glass-input text-xs text-white placeholder-emerald-200/40 focus:ring-2 focus:ring-emerald-400/40"
            />

            {/* Send Button */}
            <button
              type="button"
              onClick={() => handleSendQuery()}
              disabled={!inputQuery.trim() || isLoading}
              className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold disabled:opacity-40 transition-all cursor-pointer flex-shrink-0 shadow-glow-emerald"
              title="Send question"
            >
              <Send className="w-4 h-4 text-emerald-950 stroke-[2.5]" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
