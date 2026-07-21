import React, { useState } from 'react';
import { Flame, Trophy, Award, Target, Star, Swords, Sparkles, Check, ChevronRight } from 'lucide-react';
import { Achievement, LeaderboardEntry } from '../types';

interface GamificationProps {
  userXP: number;
  userLevel: number;
  userStreak: number;
  achievements: Achievement[];
  leaderboard: LeaderboardEntry[];
  onAddXP: (amount: number) => void;
  onClaimAchievement: (id: string, reward: number) => void;
}

export default function Gamification({
  userXP,
  userLevel,
  userStreak,
  achievements,
  leaderboard,
  onAddXP,
  onClaimAchievement
}: GamificationProps) {
  const [activeLeaderboardTab, setActiveLeaderboardTab] = useState<'weekly' | 'global'>('weekly');
  const levelProgress = (userXP % 1000) / 10; // Progress bar representation out of 1000 XP

  return (
    <div className="space-y-8">
      {/* Speaking Levels & Gamified Progression Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Level card */}
        <div className="bg-gradient-to-br from-violet-950/40 to-indigo-950/40 border border-violet-800/40 p-6 rounded-2xl relative overflow-hidden backdrop-blur-xl">
          <div className="absolute right-0 top-0 w-24 h-24 bg-violet-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-mono text-violet-400 uppercase tracking-widest font-bold">Speaking Grade</h4>
            <Star className="w-5 h-5 text-violet-400 fill-violet-400/20" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-mono font-black text-white">{userLevel}</span>
            <span className="text-xs text-slate-400 font-sans">Corporate Presenter</span>
          </div>
          {/* Level Progress */}
          <div className="mt-6 space-y-1.5 font-mono text-[10px]">
            <div className="flex justify-between text-slate-400">
              <span>LEVEL PROGRESS</span>
              <span>{userXP % 1000} / 1000 XP</span>
            </div>
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
              <div
                className="h-full bg-gradient-to-r from-violet-600 to-cyan-400 transition-all duration-500"
                style={{ width: `${levelProgress}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-500 font-sans mt-2 italic">Earn another {1000 - (userXP % 1000)} XP to unlock speaking Rank {userLevel + 1}!</p>
          </div>
        </div>

        {/* Dynamic Streak card */}
        <div className="bg-gradient-to-br from-amber-950/40 to-orange-950/40 border border-amber-800/40 p-6 rounded-2xl relative overflow-hidden backdrop-blur-xl">
          <div className="absolute right-0 top-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-mono text-amber-400 uppercase tracking-widest font-bold">Daily Streak</h4>
            <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-bounce" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-mono font-black text-white">{userStreak}</span>
            <span className="text-xs text-slate-400 font-sans">Days Unbroken</span>
          </div>

          {/* Streak tracker track representation */}
          <div className="flex gap-2.5 mt-6 justify-between">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
              const active = idx < userStreak;
              return (
                <div key={idx} className="flex flex-col items-center gap-1.5">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-mono font-bold transition-all border ${
                    active
                      ? 'bg-gradient-to-tr from-amber-600 to-orange-500 border-amber-400 text-white shadow-lg shadow-orange-950/30 font-black'
                      : 'bg-slate-950 border-slate-850 text-slate-500'
                  }`}>
                    {day}
                  </div>
                  <span className="text-[9px] font-mono text-slate-500">{day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Simple XP Giver playground proxy card */}
        <div className="bg-slate-900/60 border border-slate-800 p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">XP Accelerator</h4>
              <Sparkles className="w-4 h-4 text-cyan-400" />
            </div>
            <p className="text-xs text-slate-400 font-sans">
              Test the gamification loops by simulating immediate practice assignments! Give yourself immediate experience points.
            </p>
          </div>
          <div className="flex gap-2.5 mt-6 font-mono text-xs">
            <button
              onClick={() => onAddXP(150)}
              className="flex-1 py-2 bg-slate-950 border border-slate-800 rounded-xl hover:border-slate-700 text-white transition active:scale-95"
            >
              +150 XP
            </button>
            <button
              onClick={() => onAddXP(500)}
              className="flex-1 py-3 bg-gradient-to-r from-violet-600 to-cyan-500 hover:opacity-90 rounded-xl text-white font-bold transition active:scale-95 shadow-md"
            >
              +500 XP
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Achievements Progress & Global Leaderboards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Achievements list */}
        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4 mb-6">
            <Trophy className="w-5 h-5 text-indigo-400" />
            <div>
              <h3 className="text-base font-bold text-white font-sans">Quest Achievements</h3>
              <p className="text-[10px] text-slate-400 font-mono tracking-wider">REWARD POOL XP FOR SPEECH IMPROVERS</p>
            </div>
          </div>

          <div className="space-y-4 font-sans">
            {achievements.map((ach) => {
              const percentage = Math.min(100, Math.round((ach.progress / ach.maxProgress) * 100));
              const isClaimed = ach.unlocked;

              return (
                <div key={ach.id} className={`p-4 rounded-xl border relative transition ${
                  isClaimed
                    ? 'bg-indigo-950/15 border-indigo-500/20 text-white'
                    : 'bg-slate-950/60 border-slate-850/80 text-slate-400'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg border ${
                        isClaimed ? 'bg-indigo-600/20 border-indigo-500/40 text-indigo-400' : 'bg-slate-900 border-slate-800 text-slate-500'
                      }`}>
                        <Award className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="text-xs font-bold text-white">{ach.title}</h5>
                        <p className="text-[11px] text-slate-400 mt-0.5">{ach.description}</p>
                      </div>
                    </div>
                    {/* XP Tag */}
                    <span className="px-2 py-0.5 bg-slate-950 border border-slate-850 rounded text-[9px] font-mono text-cyan-400 font-bold">
                      +{ach.xpReward} XP
                    </span>
                  </div>

                  {/* Progress Line */}
                  <div className="mt-3.5 flex items-center justify-between gap-4">
                    <div className="flex-1 h-1 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isClaimed ? 'bg-indigo-500' : 'bg-slate-700'
                        }`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 whitespace-nowrap">
                      {ach.progress} / {ach.maxProgress}
                    </span>
                  </div>

                  {/* Claim button if complete but not unlocked yet */}
                  {!isClaimed && ach.progress >= ach.maxProgress && (
                    <button
                      onClick={() => onClaimAchievement(ach.id, ach.xpReward)}
                      className="absolute inset-0 bg-violet-600/95 hover:bg-violet-500 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition"
                    >
                      <Check className="w-4 h-4" />
                      Claim {ach.xpReward} XP Reward Now!
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Global Competitors Leaderboard */}
        <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <Swords className="w-5 h-5 text-cyan-400" />
              <div>
                <h3 className="text-base font-bold text-white font-sans">Global Arena</h3>
                <p className="text-[10px] text-slate-400 font-mono tracking-wider">ACTIVE SPEAKWISE COMPETITORS</p>
              </div>
            </div>

            {/* Toggle board intervals */}
            <div className="flex bg-slate-950 p-0.5 rounded-lg border border-slate-850">
              <button
                onClick={() => setActiveLeaderboardTab('weekly')}
                className={`px-2.5 py-1 rounded text-[10px] font-mono font-medium transition ${
                  activeLeaderboardTab === 'weekly' ? 'bg-slate-900 text-white' : 'text-slate-505 hover:text-white'
                }`}
              >
                Weekly
              </button>
              <button
                onClick={() => setActiveLeaderboardTab('global')}
                className={`px-2.5 py-1 rounded text-[10px] font-mono font-medium transition ${
                  activeLeaderboardTab === 'global' ? 'bg-slate-900 text-white' : 'text-slate-505 hover:text-white'
                }`}
              >
                All-time
              </button>
            </div>
          </div>

          <div className="space-y-2 font-sans">
            {leaderboard.map((user) => {
              let medalClass = "text-slate-500";
              if (user.rank === 1) medalClass = "text-yellow-400 text-sm font-bold";
              else if (user.rank === 2) medalClass = "text-slate-300 text-sm font-bold";
              else if (user.rank === 3) medalClass = "text-amber-600 text-sm font-bold";

              return (
                <div
                  key={user.username}
                  className={`flex items-center justify-between p-3 rounded-xl border transition ${
                    user.isSelf
                      ? 'bg-gradient-to-r from-violet-950/40 to-cyan-950/10 border-violet-500/30'
                      : 'bg-slate-950/60 border-slate-850 hover:border-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    {/* Rank counter */}
                    <span className={`w-5 text-center font-mono text-xs ${medalClass}`}>
                      {user.rank}
                    </span>
                    {/* User profile details */}
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className={`text-xs font-bold ${user.isSelf ? 'text-violet-400' : 'text-white'}`}>
                          {user.username}
                        </span>
                        {/* Self identity tag */}
                        {user.isSelf && (
                          <span className="px-1.5 py-0.2 bg-violet-600/20 text-violet-400 rounded-full text-[8px] font-mono font-medium uppercase border border-violet-500/20 tracking-wider">
                            You
                          </span>
                        )}
                        {/* Admin/Coach badges */}
                        {user.role === 'coach' && (
                          <span className="px-1.5 py-0.2 bg-rose-500/10 text-rose-400 rounded-full text-[8px] font-mono border border-rose-500/10 uppercase tracking-wide">
                            Coach
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono mt-0.5">
                        <span>Lvl {user.level}</span>
                        <span>•</span>
                        <span className="flex items-center gap-0.5 text-amber-500">
                          <Flame className="w-3 h-3 shrink-0" />
                          {user.streak}d streak
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Competitor XP value */}
                  <span className="font-mono text-xs font-bold text-slate-200">
                    {user.xp} XP
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
