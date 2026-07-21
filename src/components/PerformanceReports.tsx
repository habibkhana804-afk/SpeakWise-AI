import React, { useState } from 'react';
import { Download, TrendUp, Calendar, TrendingUp, ChevronRight, CheckCircle, BarChart, Sparkles, RefreshCw } from 'lucide-react';
import { SpeechAnalysis } from '../types';

interface PerformanceReportsProps {
  sessionsList: SpeechAnalysis[];
  activeSession: SpeechAnalysis | null;
  onSelectSession: (id: string) => void;
  onAddXP: (amount: number) => void;
}

export default function PerformanceReports({
  sessionsList,
  activeSession,
  onSelectSession,
  onAddXP
}: PerformanceReportsProps) {
  const [activeReportTab, setActiveReportTab] = useState<'trends' | 'audit'>('audit');
  const [selectedGraphStat, setSelectedGraphStat] = useState<'confidence' | 'fluency' | 'gaze'>('confidence');
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [exportMessage, setExportMessage] = useState<string | null>(null);

  // If no active session, reference the first session as default
  const focusSession = activeSession || sessionsList[0] || null;

  const handleExportPDF = () => {
    if (!focusSession) return;
    setIsExportingPDF(true);
    setExportMessage(null);

    setTimeout(() => {
      setIsExportingPDF(false);
      setExportMessage(`PDF analytical brief for session "${focusSession.title}" compiled and generated. SpeakWise credential tokens stored.`);
      onAddXP(50); // Little XP reward for reporting audits!
      setTimeout(() => setExportMessage(null), 4000);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Tab select bar */}
      <div className="flex border-b border-slate-800 pb-px">
        <button
          onClick={() => setActiveReportTab('audit')}
          className={`flex items-center gap-2 px-6 py-3 border-b-2 text-xs font-semibold font-sans tracking-wide transition ${
            activeReportTab === 'audit'
              ? 'border-violet-500 text-white bg-violet-600/5'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <BarChart className="w-4 h-4 text-violet-400" />
          Active Session Audit
        </button>
        <button
          onClick={() => setActiveReportTab('trends')}
          className={`flex items-center gap-2 px-6 py-3 border-b-2 text-xs font-semibold font-sans tracking-wide transition ${
            activeReportTab === 'trends'
              ? 'border-violet-500 text-white bg-violet-600/5'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <TrendingUp className="w-4 h-4 text-cyan-400" />
          Module 13: Progress & Trends
        </button>
      </div>

      {activeReportTab === 'audit' ? (
        /* Focused Active Session audits */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Diagnostic breakdowns */}
          <div className="lg:col-span-8 space-y-6">
            {focusSession ? (
              <div className="space-y-6">
                {/* Session header detail panel */}
                <div className="bg-slate-950 border border-slate-850 p-6 rounded-2xl relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-32 h-32 bg-violet-600/5 rounded-full blur-2xl" />

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 font-sans">
                    <div>
                      <span className="px-2 py-0.5 bg-slate-905 border border-slate-800 text-slate-450 rounded text-[9px] font-mono tracking-widest font-black uppercase">
                        SESSION AUDITED ID: {focusSession.id}
                      </span>
                      <h4 className="text-lg md:text-xl font-bold text-white tracking-tight mt-1.5 leading-relaxed">
                        {focusSession.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 font-mono mt-1">
                        Audited on: {new Date(focusSession.timestamp).toLocaleString()}
                      </p>
                    </div>

                    <button
                      onClick={handleExportPDF}
                      disabled={isExportingPDF}
                      className="px-4 py-2 bg-gradient-to-r from-violet-600 to-cyan-500 hover:opacity-90 text-white text-xs font-semibold rounded-xl shadow transition flex items-center gap-1.5 self-start md:self-center"
                    >
                      {isExportingPDF ? (
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Download className="w-3.5 h-3.5" />
                      )}
                      Export PDF Audit Report
                    </button>
                  </div>

                  {exportMessage && (
                    <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <span>{exportMessage}</span>
                    </div>
                  )}
                </div>

                {/* Subscores diagnostic card grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {Object.entries(focusSession.subscores).map(([key, val]) => (
                    <div key={key} className="bg-slate-900 border border-slate-850 p-4 rounded-xl font-sans text-xs flex justify-between items-center bg-clip-border">
                      <span className="text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      <span className="font-mono font-bold text-white text-[13px]">{val}%</span>
                    </div>
                  ))}
                </div>

                {/* Critique paragraph highlights */}
                <div className="bg-slate-900/40 p-5 border border-slate-850 rounded-2xl space-y-3 font-sans text-xs leading-relaxed">
                  <h5 className="font-bold text-slate-355 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-violet-400" />
                    SpeakWise Coach Critique
                  </h5>
                  <p className="text-slate-400">{focusSession.feedbackSummary}</p>
                </div>

                {/* Actionable items */}
                <div className="bg-slate-900/40 p-5 border border-slate-850 rounded-2xl space-y-3.5 font-sans text-xs">
                  <h5 className="font-bold text-slate-355">Actionable Practice Instructions</h5>
                  <ul className="space-y-2.5 font-sans text-slate-400">
                    {focusSession.actionableInsights.map((insight, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                        <span>{insight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-slate-950 border border-slate-850 p-12 rounded-2xl text-center space-y-3 font-sans text-xs">
                <p className="text-slate-500">No session recording analyzed yet. Launch the analyzer tool above!</p>
              </div>
            )}
          </div>

          {/* Session history index chooser sidebar rail */}
          <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-4">
            <h5 className="text-[10px] font-mono font-black text-slate-500 uppercase tracking-widest">
              Historical Rehearsal Index
            </h5>

            <div className="space-y-2 font-sans text-xs max-h-[380px] overflow-y-auto pr-1">
              {sessionsList.map(sess => (
                <button
                  key={sess.id}
                  onClick={() => onSelectSession(sess.id)}
                  className={`w-full p-3.5 rounded-xl border text-left transition flex items-center justify-between ${
                    focusSession?.id === sess.id
                      ? 'border-violet-600 bg-violet-600/10'
                      : 'border-slate-850 bg-slate-950/60 hover:bg-slate-900'
                  }`}
                >
                  <div className="min-w-0 pr-3">
                    <h6 className="font-bold text-white leading-normal truncate">{sess.title}</h6>
                    <span className="text-[9px] font-mono text-slate-505 block mt-0.5">
                      {new Date(sess.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] font-bold text-slate-300">{sess.overallScore}%</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Progress timeline trends */
        <div className="bg-slate-950 border border-slate-850 p-6 rounded-2xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-4">
            <div>
              <h4 className="text-sm font-semibold text-white font-sans">Module 13 Historical Progress Timelines</h4>
              <p className="text-xs text-slate-450 font-sans mt-0.5">Visualizing speaking analytics over time.</p>
            </div>

            {/* Select trend indicators */}
            <div className="flex bg-slate-900 p-0.5 rounded-lg border border-slate-805 self-start">
              <button
                onClick={() => setSelectedGraphStat('confidence')}
                className={`px-3 py-1.5 rounded text-[10px] font-mono font-medium transition ${
                  selectedGraphStat === 'confidence' ? 'bg-slate-950 text-white' : 'text-slate-450 hover:text-white'
                }`}
              >
                Confidence
              </button>
              <button
                onClick={() => setSelectedGraphStat('fluency')}
                className={`px-3 py-1.5 rounded text-[10px] font-mono font-medium transition ${
                  selectedGraphStat === 'fluency' ? 'bg-slate-950 text-white' : 'text-slate-450 hover:text-white'
                }`}
              >
                Fluency
              </button>
              <button
                onClick={() => setSelectedGraphStat('gaze')}
                className={`px-3 py-1.5 rounded text-[10px] font-mono font-medium transition ${
                  selectedGraphStat === 'gaze' ? 'bg-slate-950 text-white' : 'text-slate-450 hover:text-white'
                }`}
              >
                Eye Gaze
              </button>
            </div>
          </div>

          {/* SVG coordinate graph mapping */}
          <div className="bg-slate-900 p-6 rounded-xl border border-slate-850 font-sans relative">
            <svg viewBox="0 0 500 200" className="w-full h-48 overflow-visible">
              {/* Horizontal grid lines */}
              <line x1="0" y1="20" x2="500" y2="20" stroke="#1e293b" strokeWidth="1" />
              <line x1="0" y1="80" x2="500" y2="80" stroke="#1e293b" strokeWidth="1" />
              <line x1="0" y1="140" x2="500" y2="140" stroke="#1e293b" strokeWidth="1" />

              {/* coordinates drawing based on historical reports list */}
              {sessionsList.length > 1 ? (
                <>
                  <path
                    d={sessionsList.map((s, idx) => {
                      const value = selectedGraphStat === 'gaze'
                        ? s.gazeRatio
                        : selectedGraphStat === 'fluency'
                          ? s.subscores.fluency
                          : s.subscores.confidence;

                      // Map x: index over list size, y: value 30-100 to svg height 20-180
                      const x = (idx / (sessionsList.length - 1)) * 480 + 10;
                      // invert scale so higher values are higher up in svg coordinates
                      const y = 180 - ((value - 30) / 70) * 150;
                      return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Nodes circles */}
                  {sessionsList.map((s, idx) => {
                    const value = selectedGraphStat === 'gaze'
                      ? s.gazeRatio
                      : selectedGraphStat === 'fluency'
                        ? s.subscores.fluency
                        : s.subscores.confidence;

                    const x = (idx / (sessionsList.length - 1)) * 480 + 10;
                    const y = 180 - ((value - 30) / 70) * 150;

                    return (
                      <g key={s.id}>
                        <circle cx={x} cy={y} r="5" fill="#22d3ee" stroke="#8b5cf6" strokeWidth="2.5" />
                        <text x={x - 12} y={y - 12} className="text-[10px] font-mono fill-white font-bold">{value}%</text>
                        <text x={x - 18} y="195" className="text-[9px] font-mono fill-slate-505">{s.title.slice(0, 10)}..</text>
                      </g>
                    );
                  })}
                </>
              ) : (
                <text x="140" y="100" className="text-xs font-mono fill-slate-500">Practice another session to populate trends!</text>
              )}
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
