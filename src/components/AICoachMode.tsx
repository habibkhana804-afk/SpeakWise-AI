import React, { useState, useEffect } from 'react';
import { Volume2, Sparkles, AlertCircle, RefreshCw, BookOpen, Star, HelpCircle, CheckSquare } from 'lucide-react';

interface AICoachModeProps {
  onAddXP: (amount: number) => void;
}

export default function AICoachMode({ onAddXP }: AICoachModeProps) {
  const [goalTopic, setGoalTopic] = useState('Investor Pitch / Boardroom Confidence');
  const [currentSpeechText, setCurrentSpeechText] = useState('');
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [coachAdviceLog, setCoachAdviceLog] = useState<string[]>([
    "Welcome to the Arena. Set your talking topic, tap 'Synthesize Vocal Pitch', and let us polish your cadence!"
  ]);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [waveHeights, setWaveHeights] = useState<number[]>([15, 30, 20, 10, 25, 45, 12, 18, 32, 22]);

  // Simulated Voice wave animation loop when Synthesize is active
  useEffect(() => {
    if (!isSynthesizing) {
      setWaveHeights([15, 30, 20, 10, 25, 45, 12, 18, 32, 22]);
      return;
    }
    const interval = setInterval(() => {
      setWaveHeights(prev => prev.map(() => Math.floor(Math.random() * 45) + 5));
    }, 120);
    return () => clearInterval(interval);
  }, [isSynthesizing]);

  const handleFetchCoachAdvice = async () => {
    if (!currentSpeechText.trim()) return;
    setLoadingAdvice(true);

    try {
      const response = await fetch('/api/gemini/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentTranscript: currentSpeechText,
          goalTopic: goalTopic
        })
      });
      const data = await response.json();
      if (data.advice) {
        setCoachAdviceLog(prev => [data.advice, ...prev]);
        onAddXP(50); // Small incremental XP reward for active real-time coaching interactions!
      }
    } catch {
      // safe fallback
    } finally {
      setLoadingAdvice(false);
    }
  };

  const weeklyPlan = [
    {
      day: "Monday: Hook Crafting",
      task: "Present a 30-second startup idea with zero filler phrases.",
      difficulty: "Starter",
      completed: true
    },
    {
      day: "Wednesday: Posture Rigidity",
      task: "Simulate slide timing keeping head pose alignment consistent.",
      difficulty: "Intermediate",
      completed: false
    },
    {
      day: "Friday: Corporate Q&A",
      task: "Practice software architecture mock interviews with TTS audio cues.",
      difficulty: "Advanced",
      completed: false
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Waveform audio simulator and real-time prompt analyzer */}
      <div className="lg:col-span-7 bg-slate-950 border border-slate-850 p-6 rounded-2xl relative shadow-2xl space-y-6 overflow-hidden">
        {/* Glow corner element */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-violet-600/5 rounded-full blur-2xl" />

        <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-900 pb-3">
          <span className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isSynthesizing ? 'bg-violet-500 animate-pulse' : 'bg-slate-700'}`} />
            {isSynthesizing ? 'VOCAL HARMONICS COLLECTION ACTIVE' : 'AUDIO INPUT IDLE'}
          </span>
          <span className="text-[10px]">COACH INTERFACE v1.4</span>
        </div>

        {/* Dynamic Speech target config */}
        <div className="space-y-1.5 font-sans text-xs">
          <label className="text-slate-400 font-medium">Desired Speech Topic / Goal</label>
          <input
            type="text"
            value={goalTopic}
            onChange={(e) => setGoalTopic(e.target.value)}
            className="w-full bg-slate-900 border border-slate-850 focus:border-violet-600 rounded-xl py-2 px-3 text-white text-xs outline-none transition"
          />
        </div>

        {/* Audio mic waveform simulator block visualization */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-850 space-y-4">
          <div className="flex justify-center items-center gap-1.5 h-16">
            {waveHeights.map((h, i) => (
              <div
                key={i}
                className="w-1.5 bg-gradient-to-t from-violet-600 to-cyan-400 rounded-full transition-all duration-200"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => setIsSynthesizing(!isSynthesizing)}
              className={`px-5 py-2 text-xs font-bold rounded-lg border transition ${
                isSynthesizing
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                  : 'bg-violet-600/10 border-violet-500/30 text-violet-400 hover:bg-violet-600/20'
              }`}
            >
              {isSynthesizing ? 'Mute Mic Input' : 'Synthesize Mic Input'}
            </button>
          </div>
        </div>

        {/* Real-time speech input */}
        <div className="space-y-3 font-sans text-xs">
          <label className="text-slate-400 font-bold">Spoken Speech Line Mockup</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={currentSpeechText}
              onChange={(e) => setCurrentSpeechText(e.target.value)}
              placeholder="Speak or type a small sentence snippet here to receive dynamic coaching suggestions..."
              className="flex-1 bg-slate-900 border border-slate-850 focus:border-violet-650 rounded-xl py-2.5 px-3.5 text-white text-xs outline-none transition"
            />
            <button
              onClick={handleFetchCoachAdvice}
              disabled={loadingAdvice || !currentSpeechText.trim()}
              className="px-5 bg-gradient-to-r from-violet-600 to-cyan-500 text-white rounded-xl text-xs font-semibold hover:opacity-95 transition flex items-center gap-1.5 shadow-md"
            >
              {loadingAdvice && <RefreshCw className="w-3 cursor-pointer animate-spin" />}
              Fetch Advice
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Coach logs feedback panels */}
      <div className="lg:col-span-5 space-y-6">
        {/* Living suggest box */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-850 pb-3">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Dynamic AI Voice Critique</h4>
          </div>

          <div className="space-y-3 max-h-[220px] overflow-y-auto pr-2 text-xs font-sans">
            {coachAdviceLog.map((advice, index) => (
              <div
                key={index}
                className={`p-3 rounded-xl border leading-relaxed ${
                  index === 0
                    ? 'bg-violet-950/20 border-violet-500/30 text-white font-medium'
                    : 'bg-slate-950/60 border-slate-850/80 text-slate-400'
                }`}
              >
                {index === 0 && (
                  <span className="text-[9px] font-mono font-black text-violet-400 uppercase tracking-widest block mb-1">
                    LATEST SUGGESTION
                  </span>
                )}
                {advice}
              </div>
            ))}
          </div>
        </div>

        {/* Weekly speech improvement assignments curriculum */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-850 pb-3">
            <BookOpen className="w-4 h-4 text-cyan-400" />
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Core Improvement Weekly Curriculums</h4>
          </div>

          <div className="space-y-3 font-sans text-xs">
            {weeklyPlan.map((plan, index) => (
              <div
                key={index}
                className={`flex items-start justify-between p-3.5 rounded-xl border ${
                  plan.completed
                    ? 'bg-emerald-500/5 border-emerald-500/10 text-slate-400'
                    : 'bg-slate-950/40 border-slate-850 text-white'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[11px] font-bold">
                    <span>{plan.day}</span>
                    <span className="text-[9px] font-mono px-1.5 bg-slate-900 border border-slate-850 rounded">
                      {plan.difficulty}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-450 leading-normal">{plan.task}</p>
                </div>

                <div className="flex items-center gap-3">
                  {plan.completed ? (
                    <span className="text-emerald-400 font-mono text-[9px] uppercase font-black">Passed</span>
                  ) : (
                    <span className="text-slate-505 font-mono text-[9px] uppercase">Pending</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
