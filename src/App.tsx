import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Mic, ShieldAlert, Sparkles, BookOpen, Presentation, Target,
  TrendingUp, Award, Shield, Landmark, Users, Menu, X, Coins, Sparkle, RefreshCw
} from 'lucide-react';

import { UserSession, SpeechAnalysis, Achievement, LeaderboardEntry, UserRole } from './types';
import { DEFAULT_USER, HISTORICAL_SESSIONS, MOCK_LEADERBOARD, MOCK_ACHIEVEMENTS } from './lib/mockData';

// Modular Component imports
import DashboardOverview from './components/DashboardOverview';
import LiveSpeechAnalyzer from './components/LiveSpeechAnalyzer';
import BiometricsHub from './components/BiometricsHub';
import AICoachMode from './components/AICoachMode';
import PracticeHub from './components/PracticeHub';
import SpecialistModes from './components/SpecialistModes';
import PerformanceReports from './components/PerformanceReports';
import Gamification from './components/Gamification';
import ModuleAuth from './components/ModuleAuth';
import AdminPanel from './components/AdminPanel';
import InvestorDocs from './components/InvestorDocs';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserSession>(DEFAULT_USER);
  const [sessionsList, setSessionsList] = useState<SpeechAnalysis[]>(HISTORICAL_SESSIONS);
  const [activeSession, setActiveSession] = useState<SpeechAnalysis | null>(HISTORICAL_SESSIONS[0]);

  // Gamification achievements & leaderboards in state
  const [achievements, setAchievements] = useState<Achievement[]>(MOCK_ACHIEVEMENTS);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(MOCK_LEADERBOARD);

  // Layout states
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBiometricsCapturing, setIsBiometricsCapturing] = useState(false);

  // Database synchronizers
  useEffect(() => {
    // 1. Fetch user parameters dynamically
    fetch('/api/user')
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          setCurrentUser(data);
          // Sync with Leaderboard self entry
          setLeaderboard(prev => prev.map(l => l.isSelf ? { ...l, xp: data.xp, level: data.level, streak: data.streak } : l));
        }
      })
      .catch((err) => console.log('Serving offline fallback profile metrics.', err));

    // 2. Fetch Sessions list
    fetch('/api/sessions')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setSessionsList(data);
          setActiveSession(data[0]);
        }
      })
      .catch((err) => console.log('Serving offline fallback rehearsal entries.', err));
  }, [activeTab]);

  // Handle XP incremental increments with level-up popup confirmations
  const handleRewardXP = (amount: number) => {
    fetch('/api/user/reward-xp', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount })
    })
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setCurrentUser(prev => ({
            ...prev,
            xp: data.xp,
            level: data.level
          }));
          // Sync with Leaderboard
          setLeaderboard(prev => prev.map(l => l.isSelf ? { ...l, xp: data.xp, level: data.level } : l));
        }
      })
      .catch(() => {
        // Safe offline proxy update
        const newXP = currentUser.xp + amount;
        const newLvl = Math.floor(newXP / 1000) + 1;
        setCurrentUser(prev => ({ ...prev, xp: newXP, level: newLvl }));
        setLeaderboard(prev => prev.map(l => l.isSelf ? { ...l, xp: newXP, level: newLvl } : l));
      });
  };

  const handleClaimAchievement = (id: string, reward: number) => {
    setAchievements(prev => prev.map(a => a.id === id ? { ...a, unlocked: true } : a));
    handleRewardXP(reward);
  };

  const handleNewAnalysisFetched = (newSession: SpeechAnalysis) => {
    setSessionsList(prev => [newSession, ...prev]);
    setActiveSession(newSession);
    setActiveTab('reports'); // Move automatically to reports section to review evaluation scores!

    // Increment quest progress dynamically
    setAchievements(prev => prev.map(a => {
      if (a.id === 'ach_1') {
        const newProg = Math.min(a.maxProgress, a.progress + 1);
        return { ...a, progress: newProg };
      }
      return a;
    }));
  };

  const sidebarItems = [
    { id: 'dashboard', label: 'Premium Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'analyzer', label: 'Live Speech Analyzer', icon: <Mic className="w-4 h-4" /> },
    { id: 'biometrics', label: 'Confidence Biometrics', icon: <ShieldAlert className="w-4 h-4 text-cyan-400" /> },
    { id: 'coach', label: 'Module 7: AI Coach', icon: <Sparkles className="w-4 h-4 text-violet-400" /> },
    { id: 'practice', label: 'Practice Classrooms', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'specialty', label: 'Specialist Modes', icon: <Target className="w-4 h-4 text-emerald-400" /> },
    { id: 'reports', label: 'Performance Audits', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'gamification', label: 'Competitive Arena', icon: <Award className="w-4 h-4 text-amber-500" /> },
    { id: 'auth', label: 'Security & Auth', icon: <Shield className="w-4 h-4 text-blue-450" /> },
    { id: 'admin', label: 'Admin Terminal', icon: <Landmark className="w-4 h-4 text-rose-450" />, adminOnly: true },
    { id: 'pitch', label: 'Pitch deck & SaaS', icon: <Coins className="w-4 h-4 text-cyan-455" /> }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex font-sans overflow-x-hidden select-none selection:bg-violet-600/30">
      {/* Background ambient lighting effects */}
      <div className="fixed top-0 left-0 w-full h-[600px] bg-gradient-to-b from-indigo-950/20 via-slate-950/0 to-slate-950/0 pointer-events-none z-0" />

      {/* DESKTOP SIDEBAR RAIL */}
      <aside className="hidden lg:flex w-64 bg-slate-950 border-r border-slate-900 flex-col justify-between p-5 grow-0 shrink-0 z-30">
        <div className="space-y-6">
          {/* Platform main logotype */}
          <div className="flex items-center gap-3 px-2">
            <div className="p-2 h-9 w-9 bg-gradient-to-tr from-violet-600 to-cyan-500 text-white font-black font-mono flex items-center justify-center rounded-xl shadow-lg shadow-violet-950/30 leading-none">
              SW
            </div>
            <div>
              <span className="text-sm font-black font-sans text-white tracking-widest uppercase">
                SPEAKWISE AI
              </span>
              <p className="text-[9px] font-mono font-medium text-violet-450 uppercase tracking-widest mt-0.5">
                Communication Coach
              </p>
            </div>
          </div>

          {/* Navigation Links list */}
          <nav className="space-y-1 font-sans text-xs">
            {sidebarItems.map((item) => {
              // Hide corporate admin metrics if user role has not been updated in secure Auth portal
              if (item.adminOnly && currentUser.role !== UserRole.ADMIN) return null;

              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 py-2 px-3.5 rounded-xl transition ${
                    active
                      ? 'bg-gradient-to-r from-violet-600/15 via-violet-600/5 to-cyan-500/0 border border-violet-500/20 text-white font-bold shadow-sm'
                      : 'border border-transparent text-slate-400 hover:text-white hover:bg-slate-900/40'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar user footer profile quick detail */}
        <div className="p-3.5 bg-slate-900/30 border border-slate-900 rounded-2xl flex items-center justify-between text-xs font-sans">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-white uppercase font-mono border border-slate-700">
              {currentUser.username ? currentUser.username.slice(0, 2) : 'SP'}
            </div>
            <div>
              <div className="font-bold text-white truncate max-w-28 text-[11px]">{currentUser.username}</div>
              <div className="text-[10px] text-slate-450 uppercase font-mono">{currentUser.role}</div>
            </div>
          </div>
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        </div>
      </aside>

      {/* MAIN CONTAINER LAYOUT SHELL */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        {/* MOBILE LAYOUT HEADER */}
        <header className="lg:hidden h-16 border-b border-slate-900 px-6 flex items-center justify-between bg-slate-950/80 backdrop-blur-md sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-gradient-to-tr from-violet-600 to-cyan-500 text-white rounded-lg text-xs font-black font-mono">
              SW
            </div>
            <span className="text-sm font-black text-white tracking-widest uppercase">SPEAKWISE</span>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 bg-slate-900 border border-slate-800 text-slate-300 rounded-lg hover:text-white transition"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </header>

        {/* MOBILE NAVIGATION DRAWER */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 top-16 bg-slate-950 z-30 p-6 flex flex-col justify-between border-t border-slate-900 animate-fade-in lg:hidden font-sans">
            <nav className="space-y-1.5 text-xs">
              {sidebarItems.map((item) => {
                if (item.adminOnly && currentUser.role !== UserRole.ADMIN) return null;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 py-2.5 px-4 rounded-xl transition ${
                      active
                        ? 'bg-gradient-to-r from-violet-600/10 to-cyan-500/0 border border-violet-500/20 text-white font-bold'
                        : 'text-slate-450 hover:bg-slate-900'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="p-4 bg-slate-900 rounded-xl flex items-center gap-3 text-xs">
              <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 font-mono font-bold text-white uppercase flex items-center justify-center">
                SU
              </div>
              <div>
                <div className="font-bold text-white">{currentUser.username}</div>
                <div className="text-[10px] text-slate-500 uppercase font-mono">{currentUser.role}</div>
              </div>
            </div>
          </div>
        )}

        {/* CENTRAL HERO SCENE */}
        <main className="flex-1 p-6 md:p-8 lg:p-10 max-w-7xl w-full mx-auto space-y-8 overflow-y-auto min-h-[calc(100vh-4rem)] lg:min-h-screen">
          {/* Active section router map */}
          {activeTab === 'dashboard' && (
            <DashboardOverview
              recentReports={sessionsList}
              currentLevel={currentUser.level}
              currentStreak={currentUser.streak}
              currentXP={currentUser.xp}
              onSelectSession={(id) => {
                const s = sessionsList.find(r => r.id === id);
                if (s) {
                  setActiveSession(s);
                  setActiveTab('reports');
                }
              }}
              onShortcutClick={(tab) => setActiveTab(tab)}
              onStartSpeechRecorderShortcut={() => setActiveTab('analyzer')}
            />
          )}

          {activeTab === 'analyzer' && (
            <LiveSpeechAnalyzer
              onAddXP={handleRewardXP}
              onNewAnalysisFetched={handleNewAnalysisFetched}
              onStartBiometricsCapture={(capture) => setIsBiometricsCapturing(capture)}
            />
          )}

          {activeTab === 'biometrics' && (
            <BiometricsHub
              isCapturing={isBiometricsCapturing}
            />
          )}

          {activeTab === 'coach' && (
            <AICoachMode
              onAddXP={handleRewardXP}
            />
          )}

          {activeTab === 'practice' && (
            <PracticeHub
              onAddXP={handleRewardXP}
              onNewAnalysisFetched={handleNewAnalysisFetched}
            />
          )}

          {activeTab === 'specialty' && (
            <SpecialistModes
              onAddXP={handleRewardXP}
              onNewAnalysisFetched={handleNewAnalysisFetched}
            />
          )}

          {activeTab === 'reports' && (
            <PerformanceReports
              sessionsList={sessionsList}
              activeSession={activeSession}
              onSelectSession={(id) => {
                const s = sessionsList.find(r => r.id === id);
                if (s) setActiveSession(s);
              }}
              onAddXP={handleRewardXP}
            />
          )}

          {activeTab === 'gamification' && (
            <Gamification
              userXP={currentUser.xp}
              userLevel={currentUser.level}
              userStreak={currentUser.streak}
              achievements={achievements}
              leaderboard={leaderboard}
              onAddXP={handleRewardXP}
              onClaimAchievement={handleClaimAchievement}
            />
          )}

          {activeTab === 'auth' && (
            <ModuleAuth
              currentUser={currentUser}
              onUserUpdate={(updated) => {
                setCurrentUser(updated);
                setLeaderboard(prev => prev.map(l => l.isSelf ? { ...l, role: updated.role } : l));
              }}
            />
          )}

          {activeTab === 'admin' && currentUser.role === UserRole.ADMIN && (
            <AdminPanel />
          )}

          {activeTab === 'pitch' && (
            <InvestorDocs />
          )}
        </main>
      </div>
    </div>
  );
}
