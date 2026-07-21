import React from 'react';
import { Eye, Smile, Activity, Star, Calendar, Flame, Trophy, ChevronRight, LayoutDashboard, BrainCircuit, Mic } from 'lucide-react';
import { SpeechAnalysis } from '../types';

interface DashboardOverviewProps {
  recentReports: SpeechAnalysis[];
  currentLevel: number;
  currentStreak: number;
  currentXP: number;
  onSelectSession: (id: string) => void;
  onShortcutClick: (tabName: string) => void;
  onStartSpeechRecorderShortcut: () => void;
}

export default function DashboardOverview({
  recentReports,
  currentLevel,
  currentStreak,
  currentXP,
  onSelectSession,
  onShortcutClick,
  onStartSpeechRecorderShortcut
}: DashboardOverviewProps) {
  // Aggregate averages across all historical reports for circular telemetry indicators
  const getAverage = (key: keyof SpeechAnalysis['subscores']) => {
    if (recentReports.length === 0) return 0;
    const sum = recentReports.reduce((acc, curr) => acc + (curr.subscores[key] || 0), 0);
    return Math.round(sum / recentReports.length);
  };

  const scores = {
    confidence: getAverage('confidence') || 78,
    eyeContact: getAverage('eyeContact') || 70,
    fluency: getAverage('fluency') || 78,
    pronunciation: getAverage('pronunciation') || 82,
    voiceEnergy: getAverage('voiceEnergy') || 77,
    pace: getAverage('pace') || 69,
    emotion: getAverage('emotion') || 77,
    grammar: getAverage('grammar') || 87,
    posture: getAverage('posture') || 74,
    overall: Math.round(
      ((getAverage('confidence') || 78) +
        (getAverage('fluency') || 78) +
        (getAverage('grammar') || 87)) / 3
    )
  };

  const statCards = [
    { label: "Confidence Index", score: scores.confidence, color: "from-violet-500 to-indigo-500", desc: "Vocal power & head yaw" },
    { label: "Eye Contact Gaze", score: scores.eyeContact, color: "from-cyan-400 to-blue-500", desc: "Camera lens focus telemetry" },
    { label: "Fluency Stream", score: scores.fluency, color: "from-pink-500 to-rose-500", desc: "Sentence transitions & pauses" },
    { label: "Pronunciation Accuracy", score: scores.pronunciation, color: "from-amber-400 to-orange-500", desc: "Lexical clarity & phonology" },
    { label: "Vocal Energy Dynamic", score: scores.voiceEnergy, color: "from-emerald-400 to-teal-500", desc: "Amplitude variance & pitch" },
    { label: "Speaking Pace Factor", score: scores.pace, color: "from-purple-500 to-pink-500", desc: "Optimal WPM target limits" },
    { label: "Emotive Balance", score: scores.emotion, color: "from-blue-450 to-violet-500", desc: "DeepFace expression proxies" },
    { label: "Grammar & Structure", score: scores.grammar, color: "from-teal-400 to-cyan-500", desc: "Language tool syntax checks" }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Dynamic Profile and Accelerator Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        {/* Glow ambient circle */}
        <div className="absolute right-0 top-0 w-64 h-64 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute left-0 bottom-0 w-64 h-64 bg-cyan-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center gap-4 text-center md:text-left flex-col md:flex-row">
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-500 p-0.5 shadow-inner">
            <div className="bg-slate-950 w-full h-full rounded-full flex items-center justify-center font-bold text-white font-mono text-xl">
              SW
            </div>
          </div>
          <div>
            <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono text-slate-450">
              <span>WELCOME BACK</span>
              <span>•</span>
              <span className="flex items-center gap-0.5 text-amber-500">
                <Flame className="w-3.5 h-3.5 animate-bounce" />
                {currentStreak}d Streak
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-sans font-bold text-white tracking-normal mt-1 flex items-center gap-2 justify-center md:justify-start">
              SpeakerUltra
              <span className="text-xs bg-violet-600/20 text-violet-400 py-0.5 px-2.5 rounded border border-violet-500/10 font-mono tracking-widest leading-none font-bold uppercase">
                Premium
              </span>
            </h2>
          </div>
        </div>

        {/* Action center launch shortcuts */}
        <div className="flex flex-wrap justify-center gap-3 font-sans text-xs">
          <button
            onClick={onStartSpeechRecorderShortcut}
            className="px-5 py-2.5 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-violet-950/20 hover:opacity-95 transition flex items-center gap-2 active:scale-98"
          >
            <Mic className="w-4 h-4 text-white" />
            Live Speech Analyzer
          </button>
          <button
            onClick={() => onShortcutClick('practice')}
            className="px-4 py-2.5 bg-slate-900 border border-slate-800 text-slate-355 rounded-xl hover:bg-slate-850 hover:text-white transition flex items-center gap-1.5"
          >
            <BrainCircuit className="w-4 h-4 text-cyan-400" />
            AI Practice Hub
          </button>
        </div>
      </div>

      {/* Modules 2: High-Polish Biometric Telemetry Matrix (Glassmorphism layout) */}
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <LayoutDashboard className="w-4.5 h-4.5 text-violet-400" />
          <h3 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">
            Module 2: Biometrical Speech Telemetry
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 font-sans">
          {statCards.map((card, idx) => (
            <div
              key={idx}
              className="bg-slate-900/40 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 hover:shadow-xl transition-all duration-300 backdrop-blur-md relative overflow-hidden group"
            >
              {/* Animated subtle line under card */}
              <div
                className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-violet-600 to-cyan-500 transition-all duration-300"
                style={{ width: `${card.score}%` }}
              />

              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-slate-400 tracking-tight uppercase">
                  {card.label}
                </span>
                <span className="text-xs font-mono font-bold text-slate-500 uppercase">
                  METRIC
                </span>
              </div>

              <div className="flex items-baseline gap-1.5 mt-2.5">
                <span className="text-3xl font-mono font-black text-white">
                  {card.score}
                </span>
                <span className="text-[10px] text-slate-550 font-mono font-bold">/ 100</span>
              </div>

              <p className="text-[10px] text-slate-500 mt-2 italic leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Section split: Historical sessions + gamified Quick indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Recent speech sessions logs list */}
        <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4 mb-4">
            <div>
              <h4 className="text-base font-bold text-white font-sans">Recent Rehearsal Logs</h4>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider">SECURE DATABASE SESSION INDEX</p>
            </div>
            <button
              onClick={() => onShortcutClick('reports')}
              className="text-[11px] text-cyan-400 hover:underline flex items-center font-sans"
            >
              All Reports <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3 font-sans">
            {recentReports.map((sess) => (
              <div
                key={sess.id}
                onClick={() => onSelectSession(sess.id)}
                className="flex items-center justify-between p-3.5 rounded-xl border border-slate-850 hover:bg-slate-950 bg-slate-950/60 hover:border-slate-700 transition cursor-pointer group"
              >
                <div className="min-w-0 pr-4">
                  <h5 className="text-xs font-bold text-white group-hover:text-violet-400 transition truncate leading-relaxed">
                    {sess.title}
                  </h5>
                  <div className="flex items-center gap-3 text-[10px] text-slate-450 font-mono mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(sess.timestamp).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric'
                      })}
                    </span>
                    <span>•</span>
                    <span>{Math.floor(sess.durationSeconds / 60)}m {sess.durationSeconds % 60}s duration</span>
                  </div>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-white">
                      Score: {sess.overallScore}%
                    </div>
                    <div className="text-[9px] text-slate-400 mt-0.5">
                      {sess.wpm} WordsPerMin
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-650 group-hover:text-white transition" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business and Growth telemetry quick stats panel */}
        <div className="lg:col-span-4 bg-slate-910/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-md space-y-6">
          <div>
            <h4 className="text-sm font-semibold text-slate-300 font-sans tracking-wide">SpeakWise Quick Metrics</h4>
            <p className="text-[10px] text-slate-500 font-mono tracking-wider">ACCUMULATIVE GRADE METRICS</p>
          </div>

          <div className="space-y-4 font-sans text-xs">
            {/* Quick progress item 1 */}
            <div className="flex items-center justify-between py-2 border-b border-slate-850">
              <span className="text-slate-450 font-medium">Accumulated XP Points</span>
              <span className="font-mono text-cyan-400 font-bold">{currentXP} XP</span>
            </div>

            {/* Quick progress item 2 */}
            <div className="flex items-center justify-between py-2 border-b border-slate-850">
              <span className="text-slate-450 font-medium">Practice Level reached</span>
              <span className="font-mono text-white">Rank {currentLevel}</span>
            </div>

            {/* Quick progress item 3 */}
            <div className="flex items-center justify-between py-2 border-b border-slate-850">
              <span className="text-slate-450 font-medium">Average overall score</span>
              <span className="font-mono text-violet-400 font-bold">{scores.overall}%</span>
            </div>

            {/* Quick progress item 4 */}
            <div className="flex items-center justify-between py-2">
              <span className="text-slate-450 font-medium">Streak Multiplier active</span>
              <span className="px-1.5 py-0.2 bg-amber-600/10 text-amber-400 font-mono border border-amber-500/10 rounded font-bold">
                1.5x Multiplier
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
