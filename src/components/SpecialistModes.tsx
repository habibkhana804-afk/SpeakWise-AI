import React, { useState } from 'react';
import { Target, Youtube, Sparkles, RefreshCw, Send, HelpCircle, Flame, MessageSquare, VolumeX } from 'lucide-react';
import { IELTS_CUE_CARDS } from '../lib/mockData';
import { IELTSCueCard } from '../types';

interface SpecialistModesProps {
  onAddXP: (amount: number) => void;
  onNewAnalysisFetched: (data: any) => void;
}

export default function SpecialistModes({ onAddXP, onNewAnalysisFetched }: SpecialistModesProps) {
  const [activeSpecialistTab, setActiveSpecialistTab] = useState<'ielts' | 'youtube' | 'roast'>('ielts');

  // Common speech analysis states for specialist submissions
  const [userSpeechInput, setUserSpeechInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [specialistResult, setSpecialistResult] = useState<any | null>(null);

  // IELTS Mode states
  const [selectedCueCard, setSelectedCueCard] = useState<IELTSCueCard>(IELTS_CUE_CARDS[0]);
  const [ieltsPart, setIeltsPart] = useState<1 | 2 | 3>(1);

  // YouTube States
  const [targetVideoCategory, setTargetVideoCategory] = useState('Tech Review / Tutorial');

  const handleSpecialistEvaluate = async () => {
    if (!userSpeechInput.trim()) return;
    setIsSubmitting(true);
    setSpecialistResult(null);

    // Dynamic Context payload to tell prompt what mode we want
    const extras: Record<string, any> = {
      specialistMode: activeSpecialistTab
    };

    if (activeSpecialistTab === 'ielts') {
      extras.ieltsCueCardSelected = selectedCueCard.title;
      extras.ieltsPart = ieltsPart;
    } else if (activeSpecialistTab === 'youtube') {
      extras.youtubeCategory = targetVideoCategory;
    }

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: userSpeechInput,
          title: activeSpecialistTab === 'ielts'
            ? `IELTS Rehearsal: ${selectedCueCard.title}`
            : activeSpecialistTab === 'youtube'
              ? `YouTube Recording: ${targetVideoCategory}`
              : `Speech Roast Rehearsal`,
          speakDuration: 60,
          mode: activeSpecialistTab === 'ielts' ? 'IELTS Practice evaluation' : activeSpecialistTab === 'youtube' ? 'YouTube Retention check' : 'Roast Analysis',
          extras: extras
        })
      });

      const report = await response.json();
      setSpecialistResult(report);
      onNewAnalysisFetched(report);
      onAddXP(150);
    } catch {
      // safe fallback
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Tab select bar */}
      <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 self-start">
        <button
          onClick={() => {
            setActiveSpecialistTab('ielts');
            setSpecialistResult(null);
            setUserSpeechInput('');
          }}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg text-xs font-semibold font-sans tracking-tight transition ${
            activeSpecialistTab === 'ielts'
              ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-lg'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          Module 10: IELTS Coach
        </button>
        <button
          onClick={() => {
            setActiveSpecialistTab('youtube');
            setSpecialistResult(null);
            setUserSpeechInput('');
          }}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg text-xs font-semibold font-sans tracking-tight transition ${
            activeSpecialistTab === 'youtube'
              ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-lg'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Youtube className="w-3.5 h-3.5" />
          Module 11: Creator Hub
        </button>
        <button
          onClick={() => {
            setActiveSpecialistTab('roast');
            setSpecialistResult(null);
            setUserSpeechInput('');
          }}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg text-xs font-semibold font-sans tracking-tight transition ${
            activeSpecialistTab === 'roast'
              ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-lg'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          Module 12: AI Roast Mode 🔥
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Workspace details config cards */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md space-y-6">
          {activeSpecialistTab === 'ielts' && (
            <div className="space-y-4 font-sans text-xs">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <HelpCircle className="w-4 h-4 text-violet-400" />
                <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight">IELTS Grading Criteria</h4>
              </div>

              {/* Cue card selectors */}
              <div className="space-y-1.5 text-xs">
                <label className="text-slate-400 font-medium">Select Cue Card Prompt</label>
                <select
                  value={selectedCueCard.id}
                  onChange={(e) => {
                    const card = IELTS_CUE_CARDS.find(c => c.id === e.target.value);
                    if (card) setSelectedCueCard(card);
                  }}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-violet-600 rounded-xl py-2 px-3 text-white text-xs outline-none transition cursor-pointer"
                >
                  {IELTS_CUE_CARDS.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              {/* Part switcher */}
              <div className="space-y-1.5 text-xs font-sans">
                <label className="text-slate-400 font-medium">Choose IELTS Speaking Section</label>
                <div className="flex gap-2 font-mono">
                  {[1, 2, 3].map(p => (
                    <button
                      key={p}
                      onClick={() => setIeltsPart(p as any)}
                      className={`flex-1 py-1.5 rounded-lg border text-[10px] font-bold tracking-tight transition ${
                        ieltsPart === p ? 'bg-violet-600/10 border-violet-500 text-white' : 'bg-slate-950 border-slate-850 text-slate-450 hover:border-slate-800'
                      }`}
                    >
                      Part {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Cue instructions list */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-850 space-y-2.5">
                <h5 className="text-[10px] font-mono font-black text-violet-400 uppercase tracking-widest">
                  {ieltsPart === 1 ? "PART 1: INTRO & GENERAL Qs" : ieltsPart === 2 ? "PART 2: CUE CARD TASK" : "PART 3: ADVANCED DISCUSSIONS"}
                </h5>
                <p className="text-[11px] text-slate-350 leading-relaxed font-sans italic">
                  {ieltsPart === 1
                    ? selectedCueCard.part1Questions[0]
                    : ieltsPart === 2
                      ? selectedCueCard.cuePrompt
                      : selectedCueCard.part3Questions[0]}
                </p>
              </div>
            </div>
          )}

          {activeSpecialistTab === 'youtube' && (
            <div className="space-y-4 font-sans text-xs">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Youtube className="w-4 h-4 text-rose-500" />
                <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight">Creator Matrix</h4>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium">Video Content Track</label>
                <select
                  value={targetVideoCategory}
                  onChange={(e) => setTargetVideoCategory(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-violet-600 rounded-xl py-2 px-3 text-white text-xs outline-none transition cursor-pointer"
                >
                  <option>Tech Review / Tutorial</option>
                  <option>Daily Vlog / Life Diary</option>
                  <option>Venture Capital Pitch Vlog</option>
                  <option>Educational / Soft Skill Essay</option>
                </select>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-850 space-y-2">
                <h5 className="text-[10px] font-mono font-black text-rose-400 uppercase tracking-widest">Retention Index Bounds</h5>
                <p className="text-[11px] text-slate-350 leading-relaxed">
                  Avoid monotone starts! The first 15 seconds represent the absolute structural hook. Raise voice energy metrics and keep filler words at 0.
                </p>
              </div>
            </div>
          )}

          {activeSpecialistTab === 'roast' && (
            <div className="space-y-4 font-sans text-xs">
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
                <Flame className="w-4 h-4 text-amber-500" />
                <h4 className="text-xs font-bold text-white font-sans uppercase tracking-tight">SpeakWise AI Roast Lab</h4>
              </div>

              <p className="text-slate-350 leading-relaxed">
                Need high-energy correction? The friendly Humor Roast module checks transcripts for over-utilized verbal tics, hesitations, or flat speech waves and serves hilarious but helpful constructive roasting feedback!
              </p>

              <div className="p-4 bg-amber-500/5 text-amber-400/90 rounded-xl border border-amber-500/10 text-[11px] leading-relaxed italic">
                "We promise to remain strictly constructive, supportive, and 100% helpful but delightfully sarcastic!"
              </div>
            </div>
          )}
        </div>

        {/* Practice submission workspaces */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-slate-950 border border-slate-850 p-6 rounded-2xl space-y-4 font-sans relative">
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-900 pb-3">
              <span className="uppercase text-violet-400 tracking-wider">Practice Submission Workspace</span>
              <span>WORD CHECKER</span>
            </div>

            <textarea
              rows={5}
              value={userSpeechInput}
              onChange={(e) => setUserSpeechInput(e.target.value)}
              placeholder={
                activeSpecialistTab === 'ielts'
                  ? "Record or dictate your comprehensive formal IELTS answer here..."
                  : activeSpecialistTab === 'youtube'
                    ? "Incorporate a strong hook! Pitch your introductory video paragraphs right here..."
                    : "Speak or enter target sentence structure to receive the ultimate sarcasm-powered speech roast!"
              }
              className="w-full bg-slate-950 border border-slate-850 focus:border-violet-600 rounded-xl p-4 text-white hover:border-slate-850 outline-none transition resize-none leading-relaxed text-xs"
            />

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={handleSpecialistEvaluate}
                disabled={isSubmitting || !userSpeechInput.trim()}
                className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold text-xs rounded-xl shadow disabled:opacity-50 transition flex items-center gap-2"
              >
                {isSubmitting && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                Submit for Specialist Appraisal
              </button>
            </div>
          </div>

          {/* Specialist Output reports wrapper */}
          {specialistResult && (
            <div className="bg-slate-950/80 border border-slate-800 p-6 rounded-2xl space-y-6 animate-fade-in font-sans">
              <div className="flex justify-between items-center border-b border-slate-900 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-violet-600/10 text-violet-400 rounded-lg">
                    <Target className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Specialist Diagnostic Summary</h4>
                    <p className="text-[10px] text-slate-500 font-mono">APPRAISAL VERDICT LOGS</p>
                  </div>
                </div>

                {activeSpecialistTab === 'ielts' ? (
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-slate-450 uppercase tracking-widest block">IELTS BAND SCORE</span>
                    <span className="text-2xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                      Band {(specialistResult.overallScore / 11.1).toFixed(1)}
                    </span>
                  </div>
                ) : activeSpecialistTab === 'youtube' ? (
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-slate-450 uppercase tracking-widest block">AUDIENCE RETENTION POTENTIAL</span>
                    <span className="text-xl font-mono font-black text-emerald-400">
                      {Math.round(specialistResult.overallScore + 2)}%
                    </span>
                  </div>
                ) : (
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-slate-450 uppercase tracking-widest block">SARCASTIC INTENSITY</span>
                    <span className="text-xl font-mono font-black text-amber-500 uppercase tracking-wide">
                      HIGH
                    </span>
                  </div>
                )}
              </div>

              {/* Subscores details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl text-center">
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Fluency Rating</div>
                  <div className="text-lg font-mono font-bold text-white mt-1">{specialistResult.subscores.fluency}%</div>
                </div>
                <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl text-center">
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Grammar Check</div>
                  <div className="text-lg font-mono font-bold text-white mt-1">{specialistResult.subscores.grammar}%</div>
                </div>
                <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl text-center">
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Pace Index</div>
                  <div className="text-lg font-mono font-bold text-white mt-1">{specialistResult.subscores.pace}%</div>
                </div>
                <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl text-center">
                  <div className="text-[10px] font-mono text-slate-500 uppercase">Confidence Proxy</div>
                  <div className="text-lg font-mono font-bold text-white mt-1">{specialistResult.subscores.confidence}%</div>
                </div>
              </div>

              {/* Review block text */}
              <div className="space-y-3 p-4 bg-slate-900 rounded-xl border border-slate-850 text-xs">
                <h5 className="font-bold text-slate-300">Written Critique Overview</h5>
                <p className="text-slate-400 leading-relaxed font-sans">
                  {specialistResult.feedbackSummary}
                </p>
              </div>

              {/* Roasted message section */}
              <div className="p-4 bg-amber-500/5 text-amber-400 border border-amber-500/10 rounded-xl text-xs space-y-1 bg-clip-border">
                <span className="text-[10px] font-mono font-black text-amber-500 uppercase tracking-widest block">🔥 ACTIVE ROAST COMMENTS</span>
                <p className="font-serif italic leading-relaxed font-sans">
                  "{specialistResult.suggestedRoast || 'No roast compiled for this exact segment.'}"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
