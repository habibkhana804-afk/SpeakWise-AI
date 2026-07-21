import React, { useState } from 'react';
import { Presentation, MessageSquare, Upload, Sliders, Volume2, Sparkles, RefreshCw, ChevronLeft, ChevronRight, CheckCircle, Brain, Play, Pause } from 'lucide-react';
import { InterviewPreset } from '../types';
import { INTERVIEW_PRESETS } from '../lib/mockData';

interface PracticeHubProps {
  onAddXP: (amount: number) => void;
  onNewAnalysisFetched: (data: any) => void;
}

export default function PracticeHub({ onAddXP, onNewAnalysisFetched }: PracticeHubProps) {
  const [activePracticeTab, setActivePracticeTab] = useState<'presentation' | 'interview'>('presentation');

  // Presentation Practice States
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [pptSlides, setPptSlides] = useState<string[]>([
    "Title Slide: SpeakWise Enterprise SaaS Vision",
    "Market Size: $35 Billion Total Addressable Opportunity",
    "Technical Edge: Multi-modal Biometric Computer Vision Telemetry",
    "Closing Summary: Join the Seed Round"
  ]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isSimulatingAudience, setIsSimulatingAudience] = useState(false);
  const [presentationTimer, setPresentationTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerIntervalId, setTimerIntervalId] = useState<any>(null);
  const [slideTimings, setSlideTimings] = useState<number[]>([0, 0, 0, 0]);
  const [slideshowProgress, setSlideshowProgress] = useState<'idle' | 'running' | 'completed'>('idle');

  // Slide Timers
  const startPresentationTimer = () => {
    if (isTimerRunning) return;
    setIsTimerRunning(true);
    const id = setInterval(() => {
      setPresentationTimer(prev => prev + 1);
      setSlideTimings(prev => {
        const copy = [...prev];
        copy[currentSlideIndex] += 1;
        return copy;
      });
    }, 1000);
    setTimerIntervalId(id);
    if (slideshowProgress === 'idle') {
      setSlideshowProgress('running');
    }
  };

  const pausePresentationTimer = () => {
    if (!isTimerRunning) return;
    setIsTimerRunning(false);
    clearInterval(timerIntervalId);
    setTimerIntervalId(null);
  };

  const handlePPTUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      // Simulate reading customized presentation file headings based on file name
      const cleanName = file.name.split('.')[0] || "Custom Presentation";
      setPptSlides([
        `Title: ${cleanName}`,
        `Context Analysis: Key Problem & Solution Structures`,
        `Implementation Pipeline & Biometrics Engine`,
        `Commercial Budget & High Quality Revenue Projections`
      ]);
      setCurrentSlideIndex(0);
      setSlideTimings([0, 0, 0, 0]);
      setPresentationTimer(0);
      setSlideshowProgress('idle');
      pausePresentationTimer();
    }
  };

  const handleFinishPresentation = () => {
    pausePresentationTimer();
    setSlideshowProgress('completed');
    onAddXP(300);

    // Call fallback simulation endpoint to seed complete simulated slideshow stats report
    const slidesData = {
      isPPTMock: true,
      pptSlideCount: pptSlides.length,
      timingsReport: slideTimings
    };

    fetch('/api/gemini/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        transcript: `Simulated PPT presentation rehearsal for deck ${uploadedFileName || "SpeakWise Pitch"}. Speaking timings per slide: ${JSON.stringify(slideTimings)}. Rehearsal total duration: ${presentationTimer} seconds with active audience distraction feedback simulation enabled.`,
        title: uploadedFileName ? `Rehearsal: ${uploadedFileName}` : "Simulated Slide Presentation Rehearsal",
        speakDuration: presentationTimer,
        mode: 'Presentation Rehearsal',
        extras: { simulatedGaze: 88, pptSummary: slidesData }
      })
    })
      .then(res => res.json())
      .then(data => {
        onNewAnalysisFetched(data);
      });
  };

  // Interview Practice States
  const [selectedPreset, setSelectedPreset] = useState<InterviewPreset>(INTERVIEW_PRESETS[0]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [isQuestionSpeaking, setIsQuestionSpeaking] = useState(false);
  const [userAnswerInput, setUserAnswerInput] = useState('');
  const [interviewStatus, setInterviewStatus] = useState<'setup' | 'active' | 'completed'>('setup');
  const [interviewQuestions, setInterviewQuestions] = useState<string[]>([]);
  const [answerEvaluations, setAnswerEvaluations] = useState<any[]>([]);
  const [interviewLoading, setInterviewLoading] = useState(false);

  const startInterview = () => {
    setInterviewQuestions(selectedPreset.questions);
    setCurrentQuestionIdx(0);
    setAnswerEvaluations([]);
    setUserAnswerInput('');
    setInterviewStatus('active');
  };

  // Speaks interview question aloud using local speech synthesis (simulated TTS)
  const speakInterviewQuestion = () => {
    const textToSpeak = interviewQuestions[currentQuestionIdx];
    if (!textToSpeak) return;

    setIsQuestionSpeaking(true);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.onend = () => setIsQuestionSpeaking(false);
      utterance.onerror = () => setIsQuestionSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsQuestionSpeaking(false), 3000);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!userAnswerInput.trim()) return;
    setInterviewLoading(true);

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: userAnswerInput,
          title: `Interview Answer - Q${currentQuestionIdx + 1}: ${interviewQuestions[currentQuestionIdx]}`,
          speakDuration: 45,
          mode: 'Interview Mock Session',
          extras: { category: selectedPreset.category }
        })
      });
      const report = await response.json();
      setAnswerEvaluations(prev => [...prev, report]);

      if (currentQuestionIdx < interviewQuestions.length - 1) {
        setCurrentQuestionIdx(prev => prev + 1);
        setUserAnswerInput('');
      } else {
        setInterviewStatus('completed');
        onAddXP(400); // Massive bonus for completing the interview set!
      }
    } catch {
      // safe fallback
    } finally {
      setInterviewLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Visual Navigation Tabs */}
      <div className="flex border-b border-slate-800 pb-px">
        <button
          onClick={() => setActivePracticeTab('presentation')}
          className={`flex items-center gap-2.5 px-6 py-3 border-b-2 text-xs font-semibold font-sans tracking-wide transition ${
            activePracticeTab === 'presentation'
              ? 'border-violet-500 text-white bg-violet-600/5'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Presentation className="w-4 h-4" />
          Module 8: Slide Practice Rehearsal
        </button>
        <button
          onClick={() => setActivePracticeTab('interview')}
          className={`flex items-center gap-2.5 px-6 py-3 border-b-2 text-xs font-semibold font-sans tracking-wide transition ${
            activePracticeTab === 'interview'
              ? 'border-violet-500 text-white bg-violet-600/5'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          Module 9: AI Recruiter Board
        </button>
      </div>

      {activePracticeTab === 'presentation' ? (
        /* Module 8: PPT/Slides presentation practice modes */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Visual slides presentation projector container */}
            <div className="bg-slate-950 border border-slate-850 rounded-2xl p-8 relative min-h-[340px] flex flex-col justify-between overflow-hidden shadow-2xl">
              {/* Background ambient slide beam light */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

              <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-900 pb-4 z-10">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-violet-500 animate-pulse" />
                  SLIDEDECK SIMULATOR ACTIVE
                </span>
                <span>
                  SLIDE {currentSlideIndex + 1} OF {pptSlides.length}
                </span>
              </div>

              {/* Main Projector view */}
              <div className="my-8 text-center px-4 z-10">
                <span className="text-[10px] font-mono text-cyan-400 border border-cyan-500/25 bg-cyan-600/5 px-2.5 py-1 rounded">
                  PROJECTOR FOCUS AREA
                </span>
                <h4 className="text-xl md:text-2xl font-sans font-bold text-white tracking-tight mt-6 leading-relaxed">
                  {pptSlides[currentSlideIndex]}
                </h4>
                <p className="text-slate-500 text-xs mt-3 font-sans">
                  Timing: {slideTimings[currentSlideIndex]} seconds spent on this slide
                </p>
              </div>

              {/* Slide projector controls */}
              <div className="flex items-center justify-between border-t border-slate-900 pt-4 z-10 font-sans text-xs">
                <button
                  onClick={() => setCurrentSlideIndex(prev => Math.max(0, prev - 1))}
                  className="px-4 py-1.5 bg-slate-900 hover:bg-slate-850 rounded-md text-slate-350 transition flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>

                <div className="flex items-center gap-4">
                  {isTimerRunning ? (
                    <button
                      onClick={pausePresentationTimer}
                      className="p-2.5 bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/40 text-rose-400 rounded-full transition"
                      title="Pause slide timeline"
                    >
                      <Pause className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={startPresentationTimer}
                      className="p-2.5 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 rounded-full transition"
                      title="Start slide timeline"
                    >
                      <Play className="w-4 h-4 animate-pulse" />
                    </button>
                  )}
                </div>

                <button
                  onClick={() => {
                    if (currentSlideIndex < pptSlides.length - 1) {
                      setCurrentSlideIndex(prev => prev + 1);
                    } else {
                      handleFinishPresentation();
                    }
                  }}
                  className="px-5 py-1.5 bg-violet-600 hover:bg-violet-500 text-white rounded-md transition flex items-center gap-1.5"
                >
                  {currentSlideIndex < pptSlides.length - 1 ? (
                    <>Next Slide <ChevronRight className="w-4 h-4" /></>
                  ) : (
                    "Rehearsal Finished"
                  )}
                </button>
              </div>
            </div>

            {/* Slides stats display */}
            {slideshowProgress === 'completed' && (
              <div className="bg-emerald-500/5 border border-emerald-500/20 p-5 rounded-xl space-y-3 font-sans">
                <div className="flex items-center gap-2.5 text-emerald-400">
                  <CheckCircle className="w-5 h-5 shrink-0" />
                  <h5 className="text-sm font-bold">Slide Rehearsal Logged!</h5>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Excellent work! We successfully dispatched your timing telemetry to the **SpeakWise Core Analyzer** for standard score integration. Click the **Performance Reports** section on the main navigation panel to fetch the full breakdown.
                </p>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 grid grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-center">
                  <div>
                    <div className="text-[10px] text-slate-500">REHEARSAL TIME</div>
                    <div className="text-sm font-bold text-white">{presentationTimer}s</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">SLIDE COUNT</div>
                    <div className="text-sm font-bold text-white">{pptSlides.length}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">XP GAINED</div>
                    <div className="text-sm font-bold text-emerald-400">+300 XP</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-500">AVERAGE / SLIDE</div>
                    <div className="text-sm font-bold text-white">
                      {Math.round(presentationTimer / pptSlides.length)}s
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Draggable PPT slide uploader control rails */}
          <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <Sliders className="w-4 h-4 text-violet-400" />
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Simulator Controls</h4>
              </div>

              {/* PPT uploader widget */}
              <div className="border border-dashed border-slate-850 hover:border-violet-600 transition p-6 rounded-xl text-center group relative cursor-pointer font-sans bg-slate-950/40">
                <input
                  type="file"
                  accept=".ppt,.pptx,.pdf"
                  onChange={handlePPTUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="w-8 h-8 text-slate-500 group-hover:text-violet-400 mx-auto transition" />
                <h5 className="text-[11px] font-bold mt-3 text-slate-300">Drag & Drop slides here</h5>
                <p className="text-[9px] text-slate-500 mt-1 uppercase font-mono">SUPPORTS PPTX, PDF (MAX 25MB)</p>
              </div>

              {uploadedFileName && (
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-900 flex items-center justify-between text-xs font-mono text-slate-300">
                  <span className="truncate pr-4">{uploadedFileName}</span>
                  <span className="text-emerald-400 uppercase font-black text-[9px]">Loaded</span>
                </div>
              )}

              {/* Distraction simulation switches */}
              <div className="space-y-3 font-sans text-xs">
                <div className="flex items-center justify-between p-3 bg-slate-950/60 rounded-xl border border-slate-850">
                  <div>
                    <div className="font-bold text-white">Crowd Noise Simulator</div>
                    <p className="text-[10px] text-slate-450 mt-0.5 font-sans">Simulate distraction speech patterns</p>
                  </div>
                  <button
                    onClick={() => setIsSimulatingAudience(!isSimulatingAudience)}
                    className={`w-9 h-5 rounded-full transition-colors relative border ${
                      isSimulatingAudience ? 'bg-violet-600 border-violet-400' : 'bg-slate-900 border-slate-850'
                    }`}
                  >
                    <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all ${
                      isSimulatingAudience ? 'left-4.5' : 'left-0.5'
                    }`} />
                  </button>
                </div>

                {isSimulatingAudience && (
                  <div className="p-3 bg-rose-500/5 text-rose-450 border border-rose-500/10 rounded-xl text-[11px] flex gap-2">
                    <Volume2 className="w-4 h-4 shrink-0 animate-bounce" />
                    <span>Audience distraction mode active. Speak louder to bypass the crowd buzz simulation!</span>
                  </div>
                )}
              </div>
            </div>

            <p className="text-[10px] text-slate-500 font-sans leading-relaxed">
              *Your slide timing is compiled alongside our standard biometrics grid to measure total confidence metrics instantly.
            </p>
          </div>
        </div>
      ) : (
        /* Module 9: AI Recruiter Mock Interviews */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {interviewStatus === 'setup' ? (
              <div className="bg-slate-950 border border-slate-850 rounded-2xl p-8 text-center space-y-6 font-sans">
                <div className="p-4 bg-violet-600/10 border border-violet-500/20 text-violet-400 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                  <Brain className="w-8 h-8 shrink-0" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Initialize AI Recruiter Session</h4>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Choose an interview track. The AI Recruiter will serve realistic challenging questions. Speak or type your analytical solutions; SpeakWise evaluates your posture, vocabulary depth, and grammatical margins!
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left font-sans">
                  {INTERVIEW_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => setSelectedPreset(preset)}
                      className={`p-4 rounded-xl border text-left transition ${
                        selectedPreset.id === preset.id
                          ? 'border-violet-600 bg-violet-600/10'
                          : 'border-slate-850 bg-slate-900/40 hover:border-slate-800'
                      }`}
                    >
                      <h5 className="text-xs font-bold text-white">{preset.title}</h5>
                      <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2 font-mono">
                        <span>{preset.category}</span>
                        <span className="px-1.5 py-0.2 bg-slate-950 rounded border border-slate-850">
                          {preset.difficulty}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  onClick={startInterview}
                  className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg transition active:scale-98"
                >
                  Start {selectedPreset.category} Interview
                </button>
              </div>
            ) : interviewStatus === 'active' ? (
              <div className="bg-slate-950 border border-slate-850 rounded-2xl p-6 md:p-8 space-y-6 font-sans relative">
                {/* Interview flow tracking indicator */}
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-900 pb-3">
                  <span className="uppercase text-cyan-400 tracking-wider">AI interview in progress</span>
                  <span>QUESTION {currentQuestionIdx + 1} OF {interviewQuestions.length}</span>
                </div>

                {/* Recruiter Question area */}
                <div className="p-6 bg-slate-900 rounded-xl border border-slate-850 text-center relative overflow-hidden space-y-4">
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    RECRUITER QUESTION VOICE LINE
                  </div>
                  <h4 className="text-base font-sans font-bold text-white leading-relaxed">
                    {interviewQuestions[currentQuestionIdx]}
                  </h4>

                  <div className="flex justify-center gap-3">
                    <button
                      onClick={speakInterviewQuestion}
                      disabled={isQuestionSpeaking}
                      className="px-4 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-slate-350 text-xs flex items-center gap-2 transition"
                    >
                      <Volume2 className="w-4 h-4 text-violet-400" />
                      {isQuestionSpeaking ? "Recruiter speaking..." : "Play Voice Line (TTS)"}
                    </button>
                  </div>
                </div>

                {/* Answer prompt box */}
                <div className="space-y-3 font-sans text-xs">
                  <label className="text-slate-400 font-bold">Your Response Workspace</label>
                  <textarea
                    rows={4}
                    value={userAnswerInput}
                    onChange={(e) => setUserAnswerInput(e.target.value)}
                    placeholder="Type or dictate your structured technical solution here..."
                    className="w-full bg-slate-950 border border-slate-850 focus:border-violet-600 rounded-xl p-4 text-white hover:border-slate-800 outline-none transition resize-none leading-relaxed"
                  />
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      onClick={() => setInterviewStatus('setup')}
                      className="px-4 py-2 bg-slate-900 hover:bg-slate-850 rounded-lg text-slate-400 transition"
                    >
                      Quit Session
                    </button>
                    <button
                      onClick={handleEvaluateAnswer}
                      disabled={interviewLoading || !userAnswerInput.trim()}
                      className="px-6 py-2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-semibold rounded-lg shadow disabled:opacity-50 transition flex items-center gap-2"
                    >
                      {interviewLoading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                      Evaluate & Proceed
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* Completed feedback summary panel */
              <div className="bg-slate-950 border border-slate-850 rounded-2xl p-6 md:p-8 space-y-6 font-sans">
                <div className="text-center space-y-3 border-b border-slate-900 pb-6">
                  <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl">
                    ✓
                  </div>
                  <h4 className="text-lg font-bold text-white">Interview Board Completed!</h4>
                  <p className="text-xs text-slate-400">
                    Your answers were submitted. We tracked excellent metric enhancements.
                  </p>
                  <button
                    onClick={() => setInterviewStatus('setup')}
                    className="px-5 py-2 bg-slate-900 hover:bg-slate-850 rounded-lg text-xs font-semibold text-slate-350 transition"
                  >
                    Start New Interview
                  </button>
                </div>

                {/* Scorecards */}
                <div className="space-y-4">
                  <h5 className="text-xs font-mono text-slate-450 uppercase tracking-widest font-bold">
                    Question Answers Feedback
                  </h5>

                  {answerEvaluations.map((evalData, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-850 p-4 rounded-xl space-y-2">
                      <div className="flex justify-between items-center text-xs font-bold border-b border-slate-950 pb-2">
                        <span className="text-white">Q{idx + 1}: {selectedPreset.questions[idx]?.slice(0, 48)}...</span>
                        <span className="px-2 py-0.5 bg-violet-600/10 text-violet-400 border border-violet-500/10 rounded font-mono text-[10px]">
                          SCORE: {evalData.overallScore}%
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-350 leading-relaxed font-sans pt-1">
                        {evalData.feedbackSummary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* AI Recruiter Side profiles */}
          <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-2xl space-y-6">
            <div className="flex items-center gap-2.5">
              <Sliders className="w-4 h-4 text-violet-400" />
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Recruiter Panel</h4>
            </div>

            <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl space-y-3 font-sans">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center font-bold font-mono text-xs text-white uppercase shrink-0 border border-slate-700">
                  {selectedPreset.category.slice(0, 2)}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-white">Board Member AI</h5>
                  <p className="text-[10px] text-slate-500 font-mono">RECRUITMENT AGENT ACTIVES</p>
                </div>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                "Our evaluation pipeline checks candidate transcripts, vocabulary complexity indices, structural logic grids, and professional pace bounds."
              </p>
            </div>

            <div className="space-y-2.5 font-sans text-xs">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">AI BIOMETRICS RIGS</span>
              <div className="flex justify-between text-slate-400 py-1.5 border-b border-slate-850">
                <span>Cognitive Presence</span>
                <span className="text-white font-mono">Optimized</span>
              </div>
              <div className="flex justify-between text-slate-400 py-1.5 border-b border-slate-850">
                <span>WPM Standard Range</span>
                <span className="text-white font-mono">110 - 150</span>
              </div>
              <div className="flex justify-between text-slate-400 py-1.5">
                <span>Tone Matrix Check</span>
                <span className="text-slate-100 font-mono">Enabled</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
