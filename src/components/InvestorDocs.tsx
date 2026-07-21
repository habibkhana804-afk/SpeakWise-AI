import React, { useState } from 'react';
import { Landmark, TrendingUp, Cpu, Award, Zap, Users, Globe, Shield, Coins } from 'lucide-react';

interface PitchSlide {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  points: string[];
  metrics?: { label: string; value: string }[];
}

export default function InvestorDocs() {
  const [activeTab, setActiveTab] = useState<'pitch' | 'saas'>('pitch');
  const [currentSlide, setCurrentSlide] = useState(0);

  const pitchSlides: PitchSlide[] = [
    {
      title: "The Problem",
      subtitle: "Universal speech anxiety & low confidence holds back 75% of global professionals",
      icon: <Users className="w-12 h-12 text-rose-400" />,
      points: [
        "Traditional public speaking coaches cost $150-$500/hour, making help completely inaccessible.",
        "Static tutorials offer no actionable, live, or biomechanical feedback during practice.",
        "Global jobs increasingly demand elite digital English and communication fluency (IELTS, interview standards)."
      ],
      metrics: [
        { label: "Anxiety Rate", value: "75%" },
        { label: "Coaching Costs", value: "$300/hr" }
      ]
    },
    {
      title: "The Solution: SpeakWise AI",
      subtitle: "The ultimate real-time biomechanical communication co-pilot",
      icon: <Cpu className="w-12 h-12 text-cyan-400" />,
      points: [
        "Computer Vision Biometric Tracking checks posture, shoulder drop, head pose, blink rates, and smile scores.",
        "AI speech parser logs filler-word frequencies, pauses, speed (WPM), and grammatical precision.",
        "Deep Gemini-powered custom cognitive analytics act as an instantaneous, friendly coach."
      ],
      metrics: [
        { label: "Analysis Speed", value: "<1.2s" },
        { label: "User Improvement", value: "+42%" }
      ]
    },
    {
      title: "Market Opportunity & TAM",
      subtitle: "Capitalizing on the exponential growth of digital ed-tech and executive SaaS markets",
      icon: <Globe className="w-12 h-12 text-violet-400" />,
      points: [
        "Corporate L&D budgets are expanding. Over 300 million white-collar workers globally require advanced English.",
        "150 million remote creators, students, and job seekers actively spend monthly on communication preparation.",
        "Total Addressable Market (TAM) is projected to reach $35 Billion by 2030."
      ],
      metrics: [
        { label: "Target TAM", value: "$35B" },
        { label: "CAGR Growth", value: "18.2%" }
      ]
    },
    {
      title: "Growth Traction Roadmap",
      subtitle: "Viral acquisition models and strategic academic alliances",
      icon: <TrendingUp className="w-12 h-12 text-emerald-400" />,
      points: [
        "Phase 1: Direct-to-Consumer launch with standard free-tier 'AI Roast Mode' to trigger viral social loops.",
        "Phase 2: Establish IELTS and interview preparatory test center partnerships for guaranteed student cohorts.",
        "Phase 3: B2B Enterprise seats targeting recruitment engines and premium consulting networks."
      ],
      metrics: [
        { label: "Viral K-Factor", value: "1.4" },
        { label: "CAC Target", value: "$14.50" }
      ]
    }
  ];

  return (
    <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <span className="px-3 py-1 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded-full text-xs font-mono font-medium tracking-wide">
            INVESTOR SUITE v1.0
          </span>
          <h2 className="text-2xl md:text-3xl font-sans font-bold text-white tracking-tight mt-2">
            SpeakWise AI Startup Vision
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Browse our core financial slide-decks and Monetization blueprints for the SaaS platform.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 self-start">
          <button
            onClick={() => setActiveTab('pitch')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition ${
              activeTab === 'pitch'
                ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Venture Pitch Deck
          </button>
          <button
            onClick={() => setActiveTab('saas')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium transition ${
              activeTab === 'saas'
                ? 'bg-gradient-to-r from-violet-600 to-cyan-600 text-white shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Coins className="w-3.5 h-3.5" />
            SaaS Revenue Model
          </button>
        </div>
      </div>

      {activeTab === 'pitch' ? (
        <div>
          {/* Pitch Deck Slides */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center bg-slate-950/80 rounded-2xl p-6 md:p-8 border border-white/5 relative overflow-hidden min-h-[300px]">
            {/* Ambient Background Glow */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/10 shadow-inner">
                  {pitchSlides[currentSlide].icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-sans">
                    {pitchSlides[currentSlide].title}
                  </h3>
                  <p className="text-cyan-400 text-sm italic mt-0.5">
                    {pitchSlides[currentSlide].subtitle}
                  </p>
                </div>
              </div>

              <ul className="space-y-3 font-sans text-sm">
                {pitchSlides[currentSlide].points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-350">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Slide metrics panel */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 text-center space-y-4">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                KEY INDICATORS
              </span>
              {pitchSlides[currentSlide].metrics?.map((m, idx) => (
                <div key={idx} className="pb-3 border-b border-slate-850 last:border-b-0 last:pb-0">
                  <div className="text-2xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">
                    {m.value}
                  </div>
                  <div className="text-xs text-slate-400 font-sans mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Slide controls */}
          <div className="flex items-center justify-between mt-6">
            <span className="text-xs font-mono text-slate-500">
              SLIDE {currentSlide + 1} OF {pitchSlides.length}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
                disabled={currentSlide === 0}
                className="px-4 py-1.5 bg-slate-800 text-slate-300 font-medium text-xs rounded-lg hover:bg-slate-750 disabled:opacity-40 transition"
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentSlide(prev => Math.min(pitchSlides.length - 1, prev + 1))}
                disabled={currentSlide === pitchSlides.length - 1}
                className="px-4 py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-medium text-xs rounded-lg disabled:opacity-40 transition"
              >
                Next Slide
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* SaaS Revenue Models */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Plan 1 */}
            <div className="bg-slate-950 border border-slate-850 hover:border-slate-800 transition p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="px-2 py-0.5 bg-slate-850 text-slate-450 border border-slate-800 rounded text-[10px] font-mono font-bold tracking-wide">
                  TIER 1
                </span>
                <h4 className="text-lg font-bold text-white mt-2 font-sans">Explorer Free</h4>
                <p className="text-slate-400 text-xs mt-1">Get roasted, practiced, and familiar.</p>
                <div className="text-2xl font-bold font-mono text-white mt-4">
                  $0
                  <span className="text-xs text-slate-500 font-sans font-normal ml-1">/ forever</span>
                </div>
                <ul className="text-xs text-slate-300 space-y-2 mt-6">
                  <li className="flex items-center gap-2">✓ 2 Free Biometric Analyses / month</li>
                  <li className="flex items-center gap-2">✓ IELTS Cue Cards Part 1 access</li>
                  <li className="flex items-center gap-2">✓ Dynamic speech roaster</li>
                </ul>
              </div>
              <button className="w-full mt-8 py-2 bg-slate-900 border border-slate-800 text-white rounded-lg text-xs hover:bg-slate-850 font-medium transition">
                Active Tier
              </button>
            </div>

            {/* Plan 2 */}
            <div className="bg-slate-950/80 border border-violet-850/50 relative p-6 rounded-xl flex flex-col justify-between shadow-lg shadow-violet-950/10">
              <div className="absolute -top-3 right-4 px-2.5 py-0.5 bg-violet-600 text-white rounded text-[9px] font-bold tracking-wide uppercase">
                Best Value
              </div>
              <div>
                <span className="px-2 py-0.5 bg-violet-500/10 text-violet-400 border border-violet-500/20 rounded text-[10px] font-mono font-bold tracking-wide">
                  TIER 2
                </span>
                <h4 className="text-lg font-bold text-white mt-2 font-sans">Pro Communicator</h4>
                <p className="text-slate-400 text-xs mt-1">Our flagship executive coach engine.</p>
                <div className="text-2xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400 mt-4">
                  $24
                  <span className="text-xs text-slate-500 font-sans font-normal ml-1">/ month</span>
                </div>
                <ul className="text-xs text-slate-300 space-y-2 mt-6 font-sans">
                  <li className="flex items-center gap-2 text-slate-200">✓ Unlimited Real-time Speech Analysis</li>
                  <li className="flex items-center gap-2 text-slate-200">✓ Full Computer Vision Biometrics & Posture Alert</li>
                  <li className="flex items-center gap-2 text-slate-200">✓ Unlimited IELTS Part 1, 2, 3 Evaluations</li>
                  <li className="flex items-center gap-2 text-slate-200">✓ Gemini AI dynamic live-coaching panel</li>
                </ul>
              </div>
              <button className="w-full mt-8 py-2 bg-gradient-to-r from-violet-600 to-cyan-600 text-white rounded-lg text-xs font-semibold hover:opacity-90 shadow-md transition">
                Go Premium (Standard)
              </button>
            </div>

            {/* Plan 3 */}
            <div className="bg-slate-950 border border-slate-850 hover:border-slate-800 transition p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="px-2 py-0.5 bg-slate-850 text-slate-450 border border-slate-800 rounded text-[10px] font-mono font-bold tracking-wide">
                  TIER 3
                </span>
                <h4 className="text-lg font-bold text-white mt-2 font-sans">Corporate Enterprise</h4>
                <p className="text-slate-400 text-xs mt-1">White-labeled team dashboards for business.</p>
                <div className="text-2xl font-bold font-mono text-white mt-4">Custom</div>
                <ul className="text-xs text-slate-300 space-y-2 mt-6">
                  <li className="flex items-center gap-2">✓ Multi-seat licensing portal</li>
                  <li className="flex items-center gap-2">✓ Admin control & diagnostic analytics</li>
                  <li className="flex items-center gap-2">✓ Custom API integrations & DB backup</li>
                </ul>
              </div>
              <button className="w-full mt-8 py-2 bg-slate-900 border border-slate-800 text-white rounded-lg text-xs hover:bg-slate-850 font-medium transition">
                Contact Enterprise
              </button>
            </div>
          </div>

          <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-4 mt-4 text-center lg:text-left">
            <div className="flex items-center gap-4 flex-col lg:flex-row">
              <div className="p-3 bg-violet-600/15 text-violet-400 rounded-xl">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <h5 className="text-sm font-bold text-white font-sans">SaaS Profit Projections</h5>
                <p className="text-slate-400 text-xs mt-0.5">Calculated assuming 10,000 global signups within Year 1.</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-6 font-mono text-center">
              <div className="px-4 py-2 bg-slate-900 rounded-lg">
                <div className="text-xs text-slate-500">ARR (Y1)</div>
                <div className="text-sm font-bold text-emerald-400">$1.4M</div>
              </div>
              <div className="px-4 py-2 bg-slate-900 rounded-lg">
                <div className="text-xs text-slate-500">LTV</div>
                <div className="text-sm font-bold text-cyan-400">$288</div>
              </div>
              <div className="px-4 py-2 bg-slate-900 rounded-lg">
                <div className="text-xs text-slate-500">Gross Margin</div>
                <div className="text-sm font-bold text-violet-450">88%</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
