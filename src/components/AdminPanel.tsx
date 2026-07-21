import React, { useState } from 'react';
import { Database, ShieldCheck, Heart, User, Sparkles, RefreshCw, Layers, TrendingUp, Cpu, Server } from 'lucide-react';

export default function AdminPanel() {
  const [usersDb, setUsersDb] = useState([
    { id: 'usr_001', email: 'habibkhana804@gmail.com', username: 'SpeakerUltra', tier: 'PRO_ENTERPRISE', callsLeft: 'UNLIMITED', status: 'ACTIVE' },
    { id: 'usr_002', email: 'investor_guest_9@venture.com', username: 'SeedVentureGuest', tier: 'PRO_COMMUNICATION', callsLeft: '98', status: 'ACTIVE' },
    { id: 'usr_003', email: 'student_trial_44@ielts.edu', username: 'EduTrialIelts', tier: 'FREE_EXPLORER', callsLeft: '2', status: 'EXPIRED' }
  ]);

  const [aiEngineStatus, setAiEngineStatus] = useState({
    geminiStatus: 'ONLINE',
    mediaPipeLatency: '14ms',
    deepFaceRate: '98.4%',
    cvInferencePort: '3000'
  });

  const [isSyncingDb, setIsSyncingDb] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const handleSyncDatabase = () => {
    setIsSyncingDb(true);
    setSyncMessage(null);
    setTimeout(() => {
      setIsSyncingDb(false);
      setSyncMessage('Database schema synced successfully. MongoDB Atlas indexes rebuilt.');
      setTimeout(() => setSyncMessage(null), 3500);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top statistics indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 font-sans">
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl text-center">
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Platform Users</div>
          <div className="text-2xl font-mono font-bold text-white mt-1.5">{usersDb.length}</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl text-center">
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Monthly Revenue (MRR)</div>
          <div className="text-2xl font-mono font-bold text-emerald-400 mt-1.5">$5,480</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl text-center">
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">AI API Token Cost</div>
          <div className="text-2xl font-mono font-bold text-cyan-450 mt-1.5">$42.12</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl text-center">
          <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">cv pipeline state</div>
          <div className="text-2xl font-mono font-bold text-violet-400 mt-1.5">ONLINE</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* User database manager table */}
        <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md space-y-4">
          <div className="flex justify-between items-center border-b border-slate-850 pb-3">
            <div className="flex items-center gap-2.5">
              <Database className="w-4.5 h-4.5 text-violet-400" />
              <h4 className="text-xs font-mono text-slate-350 uppercase tracking-widest font-bold">Manage Platform Users</h4>
            </div>

            <button
              onClick={handleSyncDatabase}
              disabled={isSyncingDb}
              className="px-3.5 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-850 text-slate-300 rounded-lg text-xs font-mono font-bold transition flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isSyncingDb ? 'animate-spin' : ''}`} />
              Sync SaaS DB Schema
            </button>
          </div>

          {syncMessage && (
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center gap-2 font-sans">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{syncMessage}</span>
            </div>
          )}

          {/* User records table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left font-sans text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-850 text-slate-505 font-mono text-[10px] uppercase">
                  <th className="py-3 px-2">Account email / username</th>
                  <th className="py-3 px-2">Access tier</th>
                  <th className="py-3 px-2 text-center">Monthly tokens</th>
                  <th className="py-3 px-2 text-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {usersDb.map((usr) => (
                  <tr key={usr.id} className="border-b border-slate-900/50 hover:bg-slate-950/20 text-slate-300">
                    <td className="py-3.5 px-2">
                      <div className="font-bold text-white">{usr.username}</div>
                      <div className="text-[10px] text-slate-450 mt-1">{usr.email}</div>
                    </td>
                    <td className="py-3.5 px-2">
                      <span className="font-mono text-[9px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 py-0.5 px-1.5 rounded uppercase">
                        {usr.tier}
                      </span>
                    </td>
                    <td className="py-3.5 px-2 text-center font-mono">{usr.callsLeft}</td>
                    <td className="py-3.5 px-2 text-right">
                      <span className={`text-[9px] font-mono font-bold uppercase rounded py-0.5 px-1.5 border ${
                        usr.status === 'ACTIVE' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                      }`}>
                        {usr.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI system settings */}
        <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-md space-y-6">
          <div className="flex items-center gap-2.5">
            <Server className="w-4.5 h-4.5 text-cyan-400" />
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Server Diagnostic Telemetry</h4>
          </div>

          <div className="space-y-4 text-xs font-mono">
            {/* Port */}
            <div className="flex justify-between py-1.5 border-b border-slate-850">
              <span className="text-slate-500 font-sans">Active Server Ingress Port</span>
              <span className="text-cyan-400">PORT:{aiEngineStatus.cvInferencePort}</span>
            </div>

            {/* Gemini */}
            <div className="flex justify-between py-1.5 border-b border-slate-850">
              <span className="text-slate-500 font-sans">Google Gemini API</span>
              <span className="text-emerald-400">{aiEngineStatus.geminiStatus}</span>
            </div>

            {/* MediaPipe */}
            <div className="flex justify-between py-1.5 border-b border-slate-850">
              <span className="text-slate-500 font-sans">MediaPipe Frame Latency</span>
              <span className="text-white">{aiEngineStatus.mediaPipeLatency}</span>
            </div>

            {/* DeepFace */}
            <div className="flex justify-between py-1.5">
              <span className="text-slate-500 font-sans">DeepFace accuracy rating</span>
              <span className="text-white">{aiEngineStatus.deepFaceRate}</span>
            </div>
          </div>

          <p className="text-[10px] text-slate-500 font-sans leading-relaxed">
            *Platform diagnostics are securely checked in real-time on our sandboxed environment container limits.
          </p>
        </div>
      </div>
    </div>
  );
}
