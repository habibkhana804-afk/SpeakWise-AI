import React, { useState, useEffect, useRef } from 'react';
import { Eye, ShieldAlert, Smile, AlertCircle, Activity, Play, Zap, RefreshCw, BarChart2, Heart } from 'lucide-react';

interface BiometricsHubProps {
  isCapturing: boolean;
}

export default function BiometricsHub({ isCapturing }: BiometricsHubProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [blinkCount, setBlinkCount] = useState(1);
  const [smileScore, setSmileScore] = useState(82);

  // Simulated coordinate telemetry state
  const [headYaw, setHeadYaw] = useState(0.2);
  const [headPitch, setHeadPitch] = useState(-0.1);
  const [shoulderOffset, setShoulderOffset] = useState(0); // 0 means perfectly aligned
  const [eyeContactGaze, setEyeContactGaze] = useState(88); // % eye contact

  // Active micro face-mesh animation loop on canvas
  useEffect(() => {
    if (!isCapturing) return;

    let animId: number;
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        let frameCount = 0;
        const renderMesh = () => {
          frameCount++;
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // Draw dark neon blueprint background grid
          ctx.strokeStyle = '#1e293b';
          ctx.lineWidth = 1;
          const gridSize = 20;
          for (let x = 0; x < canvas.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
          }
          for (let y = 0; y < canvas.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
          }

          // Generate dynamic nodes for a biometric face mesh
          const width = canvas.width;
          const height = canvas.height;
          const centerX = width / 2;
          const centerY = height / 2 - 20;

          // Head tilt sway based on frameCount
          const tiltX = Math.sin(frameCount * 0.02) * 12;
          const tiltY = Math.cos(frameCount * 0.015) * 8;

          // Yaw / Pitch mock state updater
          if (frameCount % 40 === 0) {
            setHeadYaw(parseFloat((Math.sin(frameCount * 0.02) * 0.5).toFixed(2)));
            setHeadPitch(parseFloat((Math.cos(frameCount * 0.015) * 0.4).toFixed(2)));
            setShoulderOffset(Math.round(Math.sin(frameCount * 0.03) * 6));
            setEyeContactGaze(Math.round(80 + Math.random() * 18));
            setSmileScore(Math.round(75 + Math.random() * 20));
          }

          // Draw facial silhouette contours
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.4)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(centerX + tiltX, centerY + tiltY, 70, 95, 0, 0, Math.PI * 2);
          ctx.stroke();

          // Eyebrows
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.6)';
          ctx.lineWidth = 2.5;
          // Left eyebrow
          ctx.beginPath();
          ctx.moveTo(centerX - 40 + tiltX, centerY - 25 + tiltY);
          ctx.quadraticCurveTo(centerX - 25 + tiltX, centerY - 32 + tiltY, centerX - 10 + tiltX, centerY - 25 + tiltY);
          ctx.stroke();
          // Right eyebrow
          ctx.beginPath();
          ctx.moveTo(centerX + 10 + tiltX, centerY - 25 + tiltY);
          ctx.quadraticCurveTo(centerX + 25 + tiltX, centerY - 32 + tiltY, centerX + 40 + tiltX, centerY - 25 + tiltY);
          ctx.stroke();

          // Eyes
          ctx.fillStyle = 'rgba(6, 182, 212, 0.3)';
          ctx.strokeStyle = '#06b6d4';
          ctx.lineWidth = 1.5;
          // Left Eye orbit
          ctx.beginPath();
          ctx.ellipse(centerX - 25 + tiltX, centerY - 12 + tiltY, 12, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          // Right Eye orbit
          ctx.beginPath();
          ctx.ellipse(centerX + 25 + tiltX, centerY - 12 + tiltY, 12, 6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();

          // Pupils (flashes to simulate blinks)
          const isBlinking = (frameCount % 110 === 0 || frameCount % 111 === 0 || frameCount % 112 === 0);
          if (isBlinking) {
            if (frameCount % 110 === 0) setBlinkCount(c => c + 1);
            ctx.fillStyle = '#1e1b4b'; // Closed eyelid color
            ctx.fillRect(centerX - 38 + tiltX, centerY - 18 + tiltY, 26, 12);
            ctx.fillRect(centerX + 12 + tiltX, centerY - 18 + tiltY, 26, 12);
          } else {
            ctx.fillStyle = '#22d3ee';
            ctx.beginPath();
            ctx.arc(centerX - 25 + tiltX, centerY - 12 + tiltY, 4, 0, Math.PI * 2);
            ctx.arc(centerX + 25 + tiltX, centerY - 12 + tiltY, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          // Nose mesh
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.8)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(centerX + tiltX, centerY - 20 + tiltY);
          ctx.lineTo(centerX - 6 + tiltX, centerY + 18 + tiltY);
          ctx.lineTo(centerX + 6 + tiltX, centerY + 18 + tiltY);
          ctx.closePath();
          ctx.stroke();

          // Smile alignment / Mouth
          ctx.strokeStyle = '#a78bfa';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(centerX - 30 + tiltX, centerY + 40 + tiltY);
          // Smile curvature adapts dynamically
          ctx.quadraticCurveTo(centerX + tiltX, centerY + 52 + tiltY + (smileScore / 10), centerX + 30 + tiltX, centerY + 40 + tiltY);
          ctx.stroke();

          // Chest and shoulder tracking lines
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.35)';
          ctx.lineWidth = 2;
          ctx.setLineDash([4, 4]);
          // Cross hair focus grid
          ctx.beginPath();
          ctx.moveTo(0, centerY + 90);
          ctx.lineTo(width, centerY + 90);
          ctx.stroke();
          ctx.setLineDash([]);

          // Shoulder drop markers
          ctx.strokeStyle = '#ef4444';
          ctx.fillStyle = '#ef4444';
          ctx.font = '9px monospace';
          // If shoulders sway significantly
          if (Math.abs(shoulderOffset) > 4) {
            ctx.beginPath();
            ctx.arc(centerX - 80, centerY + 110 + shoulderOffset, 4, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillText("ALIGNMENT_DROPPED", centerX - 145, centerY + 105);
          }

          // Draw bounding mesh corner highlights
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.8)';
          ctx.lineWidth = 2;
          const offset = 10;
          // Top Left
          ctx.beginPath();
          ctx.moveTo(offset, offset + 15); ctx.lineTo(offset, offset); ctx.lineTo(offset + 15, offset); ctx.stroke();
          // Bottom Right
          ctx.beginPath();
          ctx.moveTo(width - offset, height - offset - 15); ctx.lineTo(width - offset, height - offset); ctx.lineTo(width - offset - 15, height - offset); ctx.stroke();

          animId = requestAnimationFrame(renderMesh);
        };
        renderMesh();
      }
    }

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isCapturing, smileScore]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Visual Live Biometric scanning canvas viewport */}
      <div className="lg:col-span-7 bg-slate-950 border border-slate-850 p-6 rounded-2xl relative shadow-2xl overflow-hidden flex flex-col justify-between">
        {/* Ambient indicator lights */}
        <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-900 pb-3 h-8">
          <span className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${isCapturing ? 'bg-violet-500 animate-pulse' : 'bg-slate-700'}`} />
            {isCapturing ? 'BIOMETRIC MAPPING ACTIVE' : 'WEBCAM MESH OFFLINE'}
          </span>
          <span className="text-[10px]">FPS: 45 | AGENT: MEDIAPIPE</span>
        </div>

        {/* Live Canvas Mesh Area */}
        <div className="flex-1 min-h-[300px] flex items-center justify-center relative p-2 my-2 bg-slate-950 rounded-xl border border-slate-900">
          {!isCapturing ? (
            <div className="text-center p-8 space-y-4 font-sans">
              <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-800 text-slate-505 flex items-center justify-center mx-auto text-lg">
                ✕
              </div>
              <div>
                <h5 className="text-sm font-bold text-slate-350">Biomechanical Mesh Paused</h5>
                <p className="text-xs text-slate-500 mt-2 max-w-sm mx-auto leading-relaxed">
                  Start vocal collection or rehearsal in the **Live Speech Analyzer** to trigger your local camera biomechanical face-mesh!
                </p>
              </div>
            </div>
          ) : (
            <canvas
              ref={canvasRef}
              width={420}
              height={300}
              className="max-w-full rounded-lg bg-slate-950"
            />
          )}
        </div>

        {/* Bounding posture alerts */}
        {isCapturing && Math.abs(shoulderOffset) > 4 && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs rounded-xl flex items-start gap-2.5 font-sans mt-2 animate-bounce">
            <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              <span className="font-bold">Posture Deviation Alert!</span> Align your shoulders parallel to the visual canvas grid.
            </div>
          </div>
        )}
      </div>

      {/* Telemetry metrics dashboard panels */}
      <div className="lg:col-span-5 space-y-6">
        {/* Module 4: Confidence Engine outputs */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
          <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3 mb-4">
            <Activity className="w-4.5 h-4.5 text-cyan-400" />
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Module 4: Biomechanical Telemetry</h4>
          </div>

          <div className="space-y-4 font-sans text-xs">
            {/* Eye contact ratio bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[10px] text-slate-450 uppercase">
                <span>Eye Contact Ratio</span>
                <span className={eyeContactGaze > 80 ? 'text-cyan-400' : 'text-rose-400'}>{eyeContactGaze}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                <div
                  className="h-full bg-cyan-400 transition-all duration-300"
                  style={{ width: `${eyeContactGaze}%` }}
                />
              </div>
            </div>

            {/* Yaw metric */}
            <div className="flex justify-between py-2 border-b border-slate-850">
              <span className="text-slate-400">Head Yaw Coordinate</span>
              <span className="font-mono text-white text-[11px] font-bold">{isCapturing ? `${headYaw} rad` : '0.00'}</span>
            </div>

            {/* Pitch metric */}
            <div className="flex justify-between py-2 border-b border-slate-850">
              <span className="text-slate-400">Head Pitch Coordinate</span>
              <span className="font-mono text-white text-[11px] font-bold">{isCapturing ? `${headPitch} rad` : '0.00'}</span>
            </div>

            {/* Blink Rate counts */}
            <div className="flex justify-between py-2">
              <span className="text-slate-400">Total Blink Counter</span>
              <span className="font-mono text-cyan-400 font-bold">{isCapturing ? blinkCount : '0'}</span>
            </div>
          </div>
        </div>

        {/* Module 5: Emotion AI logs */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 backdrop-blur-md">
          <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3 mb-4">
            <Smile className="w-4.5 h-4.5 text-violet-400" />
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">Module 5: Emotion Distribution</h4>
          </div>

          <div className="space-y-4 font-sans text-xs">
            {/* Smile Score bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[10px] text-slate-450 uppercase">
                <span>Smile Intensity</span>
                <span className="text-violet-400">{isCapturing ? smileScore : 0}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                <div
                  className="h-full bg-violet-500 transition-all duration-300"
                  style={{ width: `${isCapturing ? smileScore : 0}%` }}
                />
              </div>
            </div>

            {/* Emotion matrix sliders bar */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">DEEPFACE PROXIES</span>

              {/* Confident expression bar */}
              <div className="space-y-1">
                <div className="flex justify-between text-slate-450 text-[10px]">
                  <span>Confident Presence</span>
                  <span>{isCapturing ? '85%' : '0%'}</span>
                </div>
                <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500" style={{ width: isCapturing ? '85%' : '0%' }} />
                </div>
              </div>

              {/* Nervous distribution */}
              <div className="space-y-1">
                <div className="flex justify-between text-slate-450 text-[10px]">
                  <span>Nervous Clench</span>
                  <span>{isCapturing ? '12%' : '0%'}</span>
                </div>
                <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500" style={{ width: isCapturing ? '12%' : '0%' }} />
                </div>
              </div>

              {/* Neutral distribution */}
              <div className="space-y-1">
                <div className="flex justify-between text-slate-450 text-[10px]">
                  <span>Neutral composure</span>
                  <span>{isCapturing ? '62%' : '0%'}</span>
                </div>
                <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-500" style={{ width: isCapturing ? '62%' : '0%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
