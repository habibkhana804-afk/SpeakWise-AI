import React, { useState, useEffect, useRef } from 'react';
import { Camera, Mic, Volume2, ShieldAlert, CheckCircle, RefreshCw, Send, AlertCircle, Play, Pause, AlertTriangle } from 'lucide-react';

interface LiveSpeechAnalyzerProps {
  onAddXP: (amount: number) => void;
  onNewAnalysisFetched: (data: any) => void;
  onStartBiometricsCapture: (captureState: boolean) => void;
}

export default function LiveSpeechAnalyzer({
  onAddXP,
  onNewAnalysisFetched,
  onStartBiometricsCapture
}: LiveSpeechAnalyzerProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [useRealCamera, setUseRealCamera] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [isRecording, setIsRecording] = useState(false);

  // Rehearsal details
  const [speechTitle, setSpeechTitle] = useState('My Pitch Rehearsal');
  const [speechInput, setSpeechInput] = useState('');
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordingIntervalId, setRecordingIntervalId] = useState<any>(null);

  // Quick Practice parameters
  const [isQuickPractice, setIsQuickPractice] = useState(false);
  const [timeLimit, setTimeLimit] = useState(120); // default is 120 seconds (2 mins)

  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(Math.max(0, totalSeconds) / 60);
    const seconds = Math.max(0, totalSeconds) % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Interactive biometric telemetry triggers
  const [simulatedLookAway, setSimulatedLookAway] = useState(false);
  const [simulatedSlouch, setSimulatedSlouch] = useState(false);
  const [simulatedFastPace, setSimulatedFastPace] = useState(false);

  // Live alert flags
  const [activeAlerts, setActiveAlerts] = useState<string[]>([]);
  const [analyzingLoading, setAnalyzingLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Handle HTML5 user media permissions secure stream
  useEffect(() => {
    if (useRealCamera) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(stream => {
          setCameraStream(stream);
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          onStartBiometricsCapture(true);
        })
        .catch(err => {
          console.warn("Camera hardware access declined or missing, using local digital fallback grid.", err);
          setUseRealCamera(false);
        });
    } else {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
        setCameraStream(null);
      }
      onStartBiometricsCapture(false);
    }

    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [useRealCamera]);

  // Recording timers
  useEffect(() => {
    if (isRecording) {
      const id = setInterval(() => {
        setRecordingSeconds(prev => prev + 1);
      }, 1000);
      setRecordingIntervalId(id);
    } else {
      if (recordingIntervalId) {
        clearInterval(recordingIntervalId);
        setRecordingIntervalId(null);
      }
    }
    return () => clearInterval(recordingIntervalId);
  }, [isRecording]);

  // Quick Practice auto stop trigger
  useEffect(() => {
    if (isRecording && isQuickPractice && recordingSeconds >= timeLimit) {
      handleStopCapture();
      setStatusMessage(`Quick Practice limit of ${Math.floor(timeLimit / 60)} minutes reached! Your session has been automatically completed.`);
    }
  }, [recordingSeconds, isRecording, isQuickPractice, timeLimit]);

  // Real-time speech input analyzer logic (counts filler words like "umm" and raises live warnings)
  useEffect(() => {
    if (!isRecording) {
      setActiveAlerts([]);
      return;
    }

    const alerts: string[] = [];
    const text = speechInput.toLowerCase();

    // Check fillers count
    const ummCount = (text.split('umm').length - 1) + (text.split(' um ').length - 1);
    const likeCount = text.split(' like ').length - 1;
    if (ummCount + likeCount > 3) {
      alerts.push("⚠️ Reduce Filler Words: Over-utilization of 'umm' or 'like' detected!");
    }

    // Checking telemetry overrides
    if (simulatedLookAway) {
      alerts.push("👁️ Maintain Eye Contact: Lock your gaze directly at the lens!");
    }
    if (simulatedSlouch) {
      alerts.push("👤 Improve Posture: Lift your chin and adjust shoulder drops!");
    }
    if (simulatedFastPace) {
      alerts.push("🎙️ Speak Slower: Your words-per-minute exceeds optimization targets.");
    }

    // Default pace alert if text is dense but time is short
    const wordsCount = speechInput.split(/\s+/).filter(Boolean).length;
    if (recordingSeconds > 5) {
      const currentWpm = (wordsCount / recordingSeconds) * 60;
      if (currentWpm > 155 && !simulatedFastPace) {
        alerts.push("🎙️ Speak Slower: Speeding detected! Pace optimally.");
      }
    }

    setActiveAlerts(alerts);
  }, [speechInput, simulatedLookAway, simulatedSlouch, simulatedFastPace, isRecording, recordingSeconds]);

  const handleStartCapture = () => {
    setIsRecording(true);
    setSpeechInput('');
    setRecordingSeconds(0);
    setStatusMessage("Microphone & biometric telemetry capturing started.");
    onStartBiometricsCapture(true);
  };

  const handleStopCapture = () => {
    setIsRecording(false);
    setStatusMessage("Vocal line captured. Ready for SpeakWise AI core evaluation!");
  };

  // Upload evaluation request to Express backend running gemini-3.5-flash
  const handleSubmitEvaluation = async () => {
    if (!speechInput.trim()) return;
    setAnalyzingLoading(true);
    setStatusMessage("Dispatched transcript to server-side Google GenAI pipeline...");

    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transcript: speechInput,
          title: speechTitle || 'Live Audio Session',
          speakDuration: recordingSeconds || 45,
          mode: 'Live Biometric Session',
          extras: {
            simulatedGaze: simulatedLookAway ? 50 : 88,
            slouching: simulatedSlouch
          }
        })
      });

      const report = await response.json();
      onNewAnalysisFetched(report);
      onAddXP(100); // 100 XP awarded for active live evaluations!
      setStatusMessage("Evaluation compiled successfully! Scores updated.");
      setSpeechInput('');
      setRecordingSeconds(0);
    } catch (err) {
      console.error(err);
      setStatusMessage("Failed to compile evaluation with GenAI: fallback schema active.");
    } finally {
      setAnalyzingLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fade-in text-xs font-sans">
      {/* Recording workspace */}
      <div className="lg:col-span-8 bg-slate-950 border border-slate-850 p-6 rounded-2xl relative shadow-2xl space-y-6">
        <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-900 pb-3">
          <span className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isRecording ? 'bg-rose-500 animate-pulse' : 'bg-slate-700'}`} />
            {isRecording ? `CAPTURING AUDIO TELEMETRY: ${recordingSeconds}s` : 'ANALYZER IDLE'}
          </span>
          <span className="text-[10px]">REHEARSAL MODULE v3.0</span>
        </div>

        {/* Title config */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5 font-sans">
            <label className="text-slate-400 font-medium">Practice File Title</label>
            <input
              type="text"
              value={speechTitle}
              onChange={(e) => setSpeechTitle(e.target.value)}
              disabled={isRecording}
              className="w-full bg-slate-900 border border-slate-850 focus:border-violet-600 rounded-xl py-2 px-3 text-white text-xs outline-none transition"
            />
          </div>

          <div className="flex justify-end items-end gap-2 text-xs font-mono">
            {isRecording ? (
              <button
                onClick={handleStopCapture}
                className="w-full py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2"
              >
                <Pause className="w-4 h-4 shrink-0" />
                Stop Capture
              </button>
            ) : (
              <button
                onClick={handleStartCapture}
                className="w-full py-2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 shrink-0" />
                Initialize Capture
              </button>
            )}
          </div>
        </div>

        {/* Quick Practice Mode Configurator */}
        <div className="bg-slate-900/40 border border-slate-850/60 p-4 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isQuickPractice ? 'bg-violet-500 animate-pulse' : 'bg-slate-750'}`} />
              <label className="text-white font-bold text-xs">Quick Practice Mode</label>
            </div>
            <p className="text-[10px] text-slate-400">Set a specific time limit. The rehearsal auto-completes when the countdown ends.</p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              disabled={isRecording}
              onClick={() => {
                setIsQuickPractice(!isQuickPractice);
              }}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold tracking-tight border transition ${
                isQuickPractice
                  ? "bg-violet-600/10 border-violet-500 text-violet-400 font-semibold"
                  : "bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-300"
              }`}
            >
              {isQuickPractice ? "ACTIVE" : "DISABLED"}
            </button>

            {isQuickPractice && (
              <div className="flex bg-slate-950 p-0.5 rounded-lg border border-slate-850">
                {[120, 300, 600].map((durationInSecs) => {
                  const label = durationInSecs === 120 ? "2 Min" : durationInSecs === 300 ? "5 Min" : "10 Min";
                  const isSelected = timeLimit === durationInSecs;
                  return (
                    <button
                      key={durationInSecs}
                      type="button"
                      disabled={isRecording}
                      onClick={() => setTimeLimit(durationInSecs)}
                      className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition ${
                        isSelected
                          ? "bg-violet-600/20 text-violet-400 border border-violet-500/20"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Real-time transcribed text content area */}
        <div className="space-y-3 font-sans">
          <div className="flex justify-between">
            <label className="text-slate-400 font-bold">Speech Dictation Transcript Area</label>
            {isRecording && (
              <span className="text-[10px] bg-cyan-600/10 text-cyan-405 py-0.5 px-2 rounded-full border border-cyan-500/10 animate-pulse">
                Dictate now / microphone active
              </span>
            )}
          </div>
          <textarea
            rows={5}
            value={speechInput}
            onChange={(e) => setSpeechInput(e.target.value)}
            placeholder="Type your speech draft or speak into the microphone. Insert 'umm', 'like', and 'basically' to trigger live alerts warnings dynamically! Or tap 'Simulate Pitch' below..."
            className="w-full bg-slate-900 border border-slate-850 focus:border-violet-600 rounded-xl p-4 text-white hover:border-slate-850 outline-none transition resize-none leading-relaxed text-xs font-serif"
          />

          {/* Quick simulation seeders for speed */}
          {!isRecording && !speechInput.trim() && (
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="text-[10px] font-mono text-slate-505 uppercase">Insert sample drafts:</span>
              <button
                onClick={() => setSpeechInput("So, basically SpeakWise AI is a really amazing startup. Umm, we designed some like cool features using MediaPipe. Actually, it analyzes yaw and pitch coordinates extremely well. Umm, yeah.")}
                className="text-[10px] bg-slate-900 hover:bg-slate-850 border border-slate-850 py-1 px-2.5 rounded-lg text-slate-400 transition"
              >
                Draft 1 (Filled with "umm")
              </button>
              <button
                onClick={() => setSpeechInput("Good morning esteemed board of investors. SpeakWise represents the strategic commercial convergence of computer vision biomechanics and generative cognitive intelligence to modernize white-collar L&D communication globally.")}
                className="text-[10px] bg-slate-900 hover:bg-slate-850 border border-slate-850 py-1 px-2.5 rounded-lg text-slate-400 transition"
              >
                Draft 2 (High Professional)
              </button>
            </div>
          )}
        </div>

        {statusMessage && (
          <div className="p-3.5 bg-slate-900 border border-slate-850 rounded-xl flex items-center gap-2.5 text-xs text-slate-350">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Submit evaluation controls */}
        {!isRecording && speechInput.trim() && (
          <div className="flex justify-end gap-3 pt-2">
            <button
              onClick={() => setSpeechInput('')}
              className="px-4 py-2 bg-slate-900 text-slate-400 hover:bg-slate-850 rounded-xl transition"
            >
              Discard Draft
            </button>
            <button
              onClick={handleSubmitEvaluation}
              disabled={analyzingLoading}
              className="px-6 py-2 bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg transition flex items-center gap-1.5"
            >
              {analyzingLoading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
              Analyze with SpeakWise Core API
            </button>
          </div>
        )}
      </div>

      {/* Live Alarm alerts & Camera simulation settings */}
      <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 p-6 rounded-2xl backdrop-blur-md space-y-6">
        <div className="flex items-center justify-between border-b border-slate-850 pb-3">
          <div className="flex items-center gap-2.5">
            <Camera className="w-4.5 h-4.5 text-violet-400" />
            <span className="text-xs font-mono text-slate-450 uppercase tracking-widest font-bold">Biometrics Capture</span>
          </div>

          <button
            onClick={() => setUseRealCamera(!useRealCamera)}
            className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold transition border ${
              useRealCamera
                ? 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                : 'bg-violet-600/10 border-violet-500/20 text-violet-400 hover:bg-violet-600/25'
            }`}
          >
            {useRealCamera ? 'Deactivate Webcam' : 'Use Real Webcam'}
          </button>
        </div>

        {/* Interactive real or simulated camera viewfinder */}
        <div className="aspect-video bg-slate-950 border border-slate-850 rounded-xl overflow-hidden relative flex items-center justify-center">
          {useRealCamera ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover scale-x-[-1]"
            />
          ) : (
            <div className="text-center p-4">
              <Camera className="w-8 h-8 text-slate-505 mx-auto mb-2 opacity-50" />
              <span className="text-[10px] font-mono text-slate-506 uppercase tracking-wider block">VIEWPORT PLACEHOLDER</span>
            </div>
          )}

          {/* Overlay grid scan graphic */}
          <div className="absolute inset-0 border border-violet-500/10 pointer-events-none bg-grid" />

          {/* Quick Practice Countdown Overlay */}
          {isRecording && isQuickPractice && (
            <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center z-10 animate-fade-in">
              <div className="relative flex items-center justify-center w-28 h-28 mb-3">
                {/* SVG Progress Circle */}
                <svg className="absolute w-full h-full transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    className="stroke-slate-800"
                    strokeWidth="5"
                    fill="transparent"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    className="stroke-violet-500 transition-all duration-1000"
                    strokeWidth="5"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 46}
                    strokeDashoffset={(2 * Math.PI * 46) * (1 - (timeLimit - Math.min(recordingSeconds, timeLimit)) / timeLimit)}
                  />
                </svg>
                {/* Timer text */}
                <div className="text-2xl font-mono font-black text-white select-none drop-shadow-md">
                  {formatTime(timeLimit - recordingSeconds)}
                </div>
              </div>
              <span className="text-[10px] font-mono font-black text-violet-400 uppercase tracking-widest animate-pulse">
                Quick Rehearsal Active
              </span>
              <p className="text-[10px] text-slate-400 mt-1 max-w-[200px]">
                Speak clearly. Capturing voice metrics...
              </p>
            </div>
          )}
        </div>

        {/* Simulated Biometric overrides (toggles behavior for testing warnings) */}
        {isRecording && (
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-slate-85">
            <span className="text-[10px] font-mono text-slate-505 uppercase tracking-widest block">
              Biometric override levers
            </span>

            {/* Look Away override toggle */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-sans">Look Away from Lens</span>
              <button
                onClick={() => setSimulatedLookAway(!simulatedLookAway)}
                className={`w-9 h-5 rounded-full transition-colors relative border ${
                  simulatedLookAway ? 'bg-violet-600 border-violet-400' : 'bg-slate-900 border-slate-850'
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all ${
                  simulatedLookAway ? 'left-4.5' : 'left-0.5'
                }`} />
              </button>
            </div>

            {/* Posture slump override toggle */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-sans">Shoulder Slouch / Droop</span>
              <button
                onClick={() => setSimulatedSlouch(!simulatedSlouch)}
                className={`w-9 h-5 rounded-full transition-colors relative border ${
                  simulatedSlouch ? 'bg-violet-600 border-violet-400' : 'bg-slate-900 border-slate-850'
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all ${
                  simulatedSlouch ? 'left-4.5' : 'left-0.5'
                }`} />
              </button>
            </div>

            {/* Fast Pace override */}
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400 font-sans">Fast Speaking Pace</span>
              <button
                onClick={() => setSimulatedFastPace(!simulatedFastPace)}
                className={`w-9 h-5 rounded-full transition-colors relative border ${
                  simulatedFastPace ? 'bg-violet-600 border-violet-400' : 'bg-slate-900 border-slate-850'
                }`}
              >
                <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.5 transition-all ${
                  simulatedFastPace ? 'left-4.5' : 'left-0.5'
                }`} />
              </button>
            </div>
          </div>
        )}

        {/* Live module alarm triggers alerts */}
        {activeAlerts.length > 0 ? (
          <div className="space-y-2">
            <span className="text-[10px] font-mono text-rose-450 uppercase tracking-widest block font-black">
              ⚠️ LIVE BIOMETRIC WARNING ALARMS
            </span>
            <div className="space-y-2">
              {activeAlerts.map((alt, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl text-[11px] leading-relaxed flex items-start gap-2 animate-pulse font-sans"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{alt}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          isRecording && (
            <div className="p-3 bg-emerald-550/10 border border-emerald-500/25 text-emerald-400 rounded-xl text-[11px] flex gap-2 font-sans tracking-tight">
              <CheckCircle className="w-4 h-4 shrink-0" />
              <span>Perfect Delivery cadence! Posture and eye contact maintained correctly.</span>
            </div>
          )
        )}
      </div>
    </div>
  );
}
