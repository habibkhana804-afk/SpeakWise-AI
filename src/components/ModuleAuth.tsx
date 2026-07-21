import React, { useState } from 'react';
import { Shield, Sparkles, CheckCircle, Mail, Lock, User, RefreshCw, KeyRound, AlertCircle } from 'lucide-react';
import { UserRole, UserSession } from '../types';

interface ModuleAuthProps {
  currentUser: UserSession;
  onUserUpdate: (updated: UserSession) => void;
}

export default function ModuleAuth({ currentUser, onUserUpdate }: ModuleAuthProps) {
  const [formMode, setFormMode] = useState<'login' | 'signup' | 'forgot' | 'verify'>('login');
  const [email, setEmail] = useState('habibkhana804&commat;gmail.com');
  const [password, setPassword] = useState('••••••••••••');
  const [fullName, setFullName] = useState('Habib Khan');
  const [otp, setOtp] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Calls the backend to synchronize roles
  const handleRoleSwitch = async (role: UserRole) => {
    setLoading(true);
    try {
      const response = await fetch('/api/user/update-role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role })
      });
      const data = await response.json();
      if (data.success) {
        onUserUpdate({
          ...currentUser,
          role: role
        });
        setMessage(`Successfully initialized SpeakWise security session with the '${role}' role.`);
        setTimeout(() => setMessage(null), 3500);
      }
    } catch (err) {
      setErrorMsg("Failed to synchronize role updates with the server.");
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    setMessage(null);

    setTimeout(() => {
      setLoading(false);
      if (formMode === 'login') {
        setMessage("Security token generated successfully. User session initiated.");
      } else if (formMode === 'signup') {
        setFormMode('verify');
        setMessage("A secure verification code has been dispatched to your email address.");
      } else if (formMode === 'forgot') {
        setMessage("We dropped an administrative recovery ticket link to your email.");
      } else if (formMode === 'verify') {
        if (otp.length < 4) {
          setErrorMsg("Verification credentials require exactly 6 numerical digits.");
          return;
        }
        setFormMode('login');
        setMessage("Identity certified! You may proceed with logging into SpeakWise AI.");
      }
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start mb-8">
      {/* Dynamic Authentication portal form cards */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden">
        {/* Glow corner element */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-violet-600/5 rounded-full blur-2xl" />

        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold font-mono">
              SW
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-sans">Secure Portal</h3>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider">JWT AGENT AUTH v2.4</p>
            </div>
          </div>
          <span className="px-2 py-0.5 bg-slate-950 border border-slate-800 rounded text-[9px] font-mono font-bold text-emerald-400 tracking-wider">
            STATUS: ACTIVE
          </span>
        </div>

        {message && (
          <div className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-start gap-2.5 font-sans">
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{message}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl flex items-start gap-2.5 font-sans">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleAuthSubmit} className="space-y-4">
          {formMode === 'signup' && (
            <div className="space-y-1.5 font-sans text-xs">
              <label className="text-slate-400 text-xs font-medium">Enterprise Name</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-violet-600 rounded-xl py-2 pl-10 pr-4 text-white text-xs outline-none transition"
                />
              </div>
            </div>
          )}

          {formMode !== 'verify' && (
            <div className="space-y-1.5 font-sans text-xs">
              <label className="text-slate-400 text-xs font-medium">Business Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="contact@enterprise.com"
                  defaultValue={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-violet-600 rounded-xl py-2 pl-10 pr-4 text-white text-xs outline-none transition"
                />
              </div>
            </div>
          )}

          {formMode === 'verify' && (
            <div className="space-y-1.5 font-sans text-xs">
              <span className="text-[10px] font-mono text-violet-400 uppercase tracking-widest block bg-violet-600/5 py-1.5 px-3 border border-violet-500/10 rounded-lg">
                Enter simulated security code generated: "9480"
              </span>
              <label className="text-slate-400 text-xs font-medium">One-Time Verification OTP</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="text"
                  required
                  maxLength={6}
                  placeholder="9480"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-violet-600 rounded-xl py-2 pl-10 pr-4 text-white text-xs outline-none transition uppercase tracking-widest font-mono"
                />
              </div>
            </div>
          )}

          {(formMode === 'login' || formMode === 'signup') && (
            <div className="space-y-1.5 font-sans text-xs">
              <div className="flex justify-between items-center">
                <label className="text-slate-400 text-xs font-medium">Access Password</label>
                {formMode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setFormMode('forgot')}
                    className="text-[11px] text-cyan-400 hover:underline"
                  >
                    Recover Password
                  </button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  defaultValue={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 focus:border-violet-600 rounded-xl py-2 pl-10 pr-4 text-white text-xs outline-none transition"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-semibold text-xs rounded-xl shadow-lg hover:opacity-90 active:scale-98 transition flex items-center justify-center gap-2"
          >
            {loading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
            {formMode === 'login' && "Login into Dashboard"}
            {formMode === 'signup' && "Create Free Account"}
            {formMode === 'forgot' && "Send Password Pin"}
            {formMode === 'verify' && "Confirm Verification Code"}
          </button>
        </form>

        <div className="flex items-center justify-center gap-2 mt-6 text-xs text-slate-400">
          {formMode === 'login' ? (
            <>
              New to SpeakWise?
              <button onClick={() => setFormMode('signup')} className="text-violet-400 font-medium hover:underline">
                Create Account
              </button>
            </>
          ) : (
            <>
              Already have an account?
              <button onClick={() => setFormMode('login')} className="text-violet-400 font-medium hover:underline">
                Login
              </button>
            </>
          )}
        </div>
      </div>

      {/* Role Management Portal */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-md relative overflow-hidden">
        {/* Glow corner element */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-600/5 rounded-full blur-2xl" />

        <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-6">
          <div className="w-8 h-8 rounded-lg bg-indigo-950 flex items-center justify-center border border-indigo-800 text-indigo-400">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white font-sans">Role Credentials Controller</h3>
            <p className="text-[10px] text-slate-400 font-mono tracking-wider">SIMULATED ENTERPRISE ROLE DECODER</p>
          </div>
        </div>

        <p className="text-xs text-slate-350 leading-relaxed font-sans mb-6">
          Toggle SpeakWise AI roles dynamically. Switching roles simulates distinct business features, dashboard accesses, and database administrative schemas immediately.
        </p>

        <div className="space-y-3 font-sans">
          {/* User role */}
          <button
            onClick={() => handleRoleSwitch(UserRole.USER)}
            className={`w-full p-4 rounded-xl text-left border transition flex items-center justify-between ${
              currentUser.role === UserRole.USER
                ? 'bg-violet-600/10 border-violet-500/40 text-white'
                : 'bg-slate-950/60 border-slate-850 text-slate-400 hover:border-slate-800'
            }`}
          >
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                User Tier
                {currentUser.role === UserRole.USER && (
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Access self practice metrics, speech recording simulators, and report trends.</p>
            </div>
            <span className="text-[10px] font-mono text-slate-500">USER_LEVEL</span>
          </button>

          {/* Coach role */}
          <button
            onClick={() => handleRoleSwitch(UserRole.COACH)}
            className={`w-full p-4 rounded-xl text-left border transition flex items-center justify-between ${
              currentUser.role === UserRole.COACH
                ? 'bg-rose-600/10 border-rose-500/40 text-white'
                : 'bg-slate-950/60 border-slate-850 text-slate-400 hover:border-slate-800'
            }`}
          >
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                Executive Coach
                {currentUser.role === UserRole.COACH && (
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Author lesson roadmaps, update curriculum metrics, and critique evaluations.</p>
            </div>
            <span className="text-[10px] font-mono text-rose-400">COACH_LEVEL</span>
          </button>

          {/* Admin role */}
          <button
            onClick={() => handleRoleSwitch(UserRole.ADMIN)}
            className={`w-full p-4 rounded-xl text-left border transition flex items-center justify-between ${
              currentUser.role === UserRole.ADMIN
                ? 'bg-cyan-600/10 border-cyan-500/40 text-white'
                : 'bg-slate-950/60 border-slate-850 text-slate-400 hover:border-slate-800'
            }`}
          >
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-2">
                Platform Administrator
                {currentUser.role === UserRole.ADMIN && (
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                )}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5">Monitor diagnostic charts, inspect database models, and tweak security API values.</p>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">ROOT_ADMIN</span>
          </button>
        </div>
      </div>
    </div>
  );
}
