"use client";

import { useEffect, useState } from "react";
import { Cpu, Fingerprint, Eye, Compass } from "lucide-react";

export const UIOverlay = ({ stateRef }) => {
  const [metrics, setMetrics] = useState({
    gesture: "IDLE",
    shape: "SPHERE",
    tracking: false,
    fps: 0,
  });

  useEffect(() => {
    const uiInterval = setInterval(() => {
      setMetrics({
        gesture: stateRef.current.currentGesture,
        shape: stateRef.current.currentShape,
        tracking: stateRef.current.trackingActive,
        fps: stateRef.current.fps,
      });
    }, 80);

    return () => clearInterval(uiInterval);
  }, [stateRef]);

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-8 text-white/80 font-mono">
      
      {/* HEADER MATRIX SECTION */}
      <div className="w-full flex justify-between items-start">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5 text-white tracking-[0.25em] text-xs font-bold">
            <Fingerprint className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>KINETIC_MATRIX // CONSOLE</span>
          </div>
          <p className="text-[10px] text-white/30 tracking-wider font-light">VERTICAL ORIENTATION CORRECTION ACTIVE</p>
        </div>

        {/* TOP STATUS SUB-BAR */}
        <div className="flex items-center gap-4 bg-white/[0.02] border border-white/10 backdrop-blur-xl px-4 py-2 rounded-xl shadow-[0_4px_24px_rgba(0,0,0,0.4)]">
          <div className="flex items-center gap-2">
            <Eye className={`w-3.5 h-3.5 transition-colors ${metrics.tracking ? "text-emerald-400" : "text-neutral-600"}`} />
            <span className="text-[10px] tracking-wider uppercase text-white/70">TRACKING: {metrics.tracking ? "LOCKED" : "SCANNING"}</span>
          </div>
          <div className="w-[1px] h-3 bg-white/10" />
          <div className="flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-[10px] font-bold tracking-tight text-white/90">{metrics.fps} FPS</span>
          </div>
        </div>
      </div>

      {/* DISCONNECT PROMPT OVERLAY */}
      {!metrics.tracking && (
        <div className="self-center text-center max-w-xs bg-[#07070a]/70 border border-white/5 backdrop-blur-3xl p-6 rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.8)]">
          <p className="text-xs text-cyan-400 tracking-widest font-bold uppercase mb-1">AWAITING OPTICAL FEED</p>
          <p className="text-[10px] text-neutral-400 leading-relaxed font-light">
            Bring your hand into the camera viewpoint coordinates to anchor and drive the cluster profiles.
          </p>
        </div>
      )}

      {/* DASHBOARD GRID CONSOLES */}
      <div className="w-full flex justify-between items-end">
        
        {/* LEFT COLUMN: SWARM LOG DATA */}
        <div className="flex flex-col gap-1 bg-[#060609]/90 border border-white/5 backdrop-blur-2xl p-5 rounded-2xl w-full max-w-xs shadow-[0_12px_40px_rgba(0,0,0,0.6)] pointer-events-auto">
          <span className="text-[9px] tracking-[0.3em] text-white/30 font-bold uppercase block mb-2">MATRIX_DATA_FEED</span>
          <div className="flex justify-between text-xs py-1.5 border-b border-white/5">
            <span className="text-neutral-400 font-light">ACTIVE_PROFILE</span>
            <span className="text-cyan-400 font-bold tracking-wider">{metrics.shape}</span>
          </div>
          <div className="flex justify-between text-xs py-1.5">
            <span className="text-neutral-400 font-light">GESTURE_TAG</span>
            <span className="text-emerald-400 font-bold tracking-wider">{metrics.gesture}</span>
          </div>
        </div>

        {/* RIGHT COLUMN: STACKED INTERACTION LEGEND MODULE & VIDEO FEED ANCHOR */}
        <div className="flex flex-col gap-4 items-end max-w-md w-full pointer-events-auto">
          
          {/* INTERACTION MAPBOX */}
          <div className="text-right text-[10px] leading-relaxed text-neutral-400 flex flex-col gap-1.5 bg-[#060609]/70 p-5 rounded-2xl border border-white/5 w-full backdrop-blur-md shadow-[0_12px_40px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-end gap-2 text-white/80 font-bold tracking-widest text-[9px] uppercase mb-1.5">
              <Compass className="w-3.5 h-3.5 text-cyan-400" />
              <span>SWARM TRANSFORM BLUEPRINT INTERFACE</span>
            </div>
            <p>✊ <span className="text-cyan-400 font-bold">CLOSE FIST</span> → ENCLOSED CYST <span className="text-white font-bold">ROUND CIRCLE</span></p>
            <p>☝️ <span className="text-cyan-400 font-bold">1 FINGER</span> → UNBIASED VERTICAL <span className="text-white font-bold">LETTER M</span></p>
            <p>✌️ <span className="text-cyan-400 font-bold">2 FINGERS</span> → UNBIASED VERTICAL <span className="text-white font-bold">LETTER F</span></p>
            <p>🤟 <span className="text-cyan-400 font-bold">3 FINGERS</span> → COAXIAL THREE-DIMENSIONAL <span className="text-white font-bold">RING</span></p>
            <p>👍 <span className="text-cyan-400 font-bold">THUMBS UP</span> → STRANDED CYBERNETIC <span className="text-white font-bold">DNA HELIX</span></p>
            <p>🖐️ <span className="text-cyan-400 font-bold">OPEN PALM</span> → CHAOTIC SCATTER DISPERSAL MECHANISM</p>
          </div>

          {/* STRUCTURAL LAYOUT ANCHOR FOR PIP VIDEO OUTLET */}
          {/* Scaled down directly to match the 80px x 60px micro dimensions */}
          <div className="w-[30px] h-[30px] rounded-lg border border-dashed border-white/5 bg-black/[0.15] flex items-center justify-center backdrop-blur-sm shadow-inner">
            <span className="text-[6px] font-mono text-white/20 tracking-[0.1em] uppercase">MINI</span>
          </div>

        </div>

      </div>

    </div>
  );
};