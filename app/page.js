"use client";

import { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import { Scene } from "@/components/Scene";
import { UIOverlay } from "@/components/UIOverlay";
import { useHandTracker } from "@/hooks/useHandTracker";

export default function Home() {
  const [isSystemOnline, setIsSystemOnline] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZE_SYSTEM_BOOT");

  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    targetZ: 0,
    targetRotationZ: 0,
    floatOffset: 0,
    currentShape: "SPHERE",
    currentGesture: "IDLE",
    trackingActive: false,
    fps: 0,
  });

  const { webcamRef } = useHandTracker(stateRef);

  useEffect(() => {
    const statusLogs = [
      "LOADING_GRAPHICS_PIPELINE",
      "COMPILING_SPHERICAL_MATRICES",
      "STABILIZING_GEOMETRIC_ORIENTATION",
      "CONFIGURING_GESTURE_MAPS",
      "SYNCHRONIZATION_COMPLETE"
    ];

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1.5;
        const statusIdx = Math.min(Math.floor((next / 100) * statusLogs.length), statusLogs.length - 1);
        setStatusText(statusLogs[statusIdx]);
        
        if (next >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => setIsSystemOnline(true), 400);
          return 100;
        }
        return next;
      });
    }, 25);

    return () => clearInterval(progressInterval);
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#030305] select-none font-sans text-white antialiased">
      
      {/* --- MICRO PICTURE-IN-PICTURE VISUAL PREVIEW FEED --- */}
      {/* Shrunk down to an ultra-unobtrusive 80px x 60px footprint */}
      <div className={`absolute transition-all duration-700 ease-out ${
        isSystemOnline 
          ? "bottom-8 right-8 w-[160px] h-[140px] border border-white/10 rounded-lg overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,0.9)] z-20 opacity-100 scale-100 transform" 
          : "opacity-0 pointer-events-none w-1 h-1 overflow-hidden"
      }`}>
        <Webcam
          ref={webcamRef}
          audio={false}
          screenshotFormat="image/jpeg"
          videoConstraints={{ width: 640, height: 480, facingMode: "user" }}
          className="w-full h-full object-cover scale-x-[-1] brightness-110 contrast-105"
        />
        {/* Subtle HUD Overlay scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-15" />
        <div className="absolute top-1 left-1 flex items-center gap-0.5 bg-black/60 backdrop-blur-md px-1 py-0.2 rounded text-[6px] font-mono tracking-tighter text-cyan-400">
          <span className="w-0.5 h-0.5 rounded-full bg-cyan-400 animate-pulse" />
          CAM
        </div>
      </div>

      {/* --- LOADING PORTAL --- */}
      {!isSystemOnline && (
        <div className="absolute inset-0 bg-[#030305] flex justify-center items-center p-6 z-50 transition-all duration-700 ease-in-out">
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] bg-[size:20px_20px]" />
          
          <div className="relative w-full max-w-md bg-gradient-to-b from-white/[0.03] to-transparent border border-white/10 backdrop-blur-3xl px-8 py-12 rounded-3xl shadow-[0_32px_100px_rgba(0,0,0,0.9),inset_0_1px_0px_rgba(255,255,255,0.1)] flex flex-col items-center gap-8 text-center">
            
            <div className="absolute -top-16 w-64 h-64 bg-cyan-500/[0.08] blur-[70px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-16 w-64 h-64 bg-indigo-600/[0.06] blur-[70px] rounded-full pointer-events-none" />

            <div className="absolute top-5 left-5 w-4 h-4 border-t-2 border-l-2 border-white/10" />
            <div className="absolute top-5 right-5 w-4 h-4 border-t-2 border-r-2 border-white/10" />
            <div className="absolute bottom-5 left-5 w-4 h-4 border-b-2 border-l-2 border-white/10" />
            <div className="absolute bottom-5 right-5 w-4 h-4 border-b-2 border-r-2 border-white/10" />

            <div className="flex items-center gap-2 text-[9px] tracking-[0.4em] text-cyan-400 font-mono uppercase font-semibold">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>SYSTEM_ORBIT_BOOT</span>
            </div>

            <div className="relative flex justify-center items-center w-40 h-40">
              <svg className="absolute w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" className="stroke-white/[0.02]" strokeWidth="2" fill="transparent" />
                <circle 
                  cx="50" cy="50" r="44" 
                  className="stroke-cyan-400 transition-all duration-300 ease-out" 
                  strokeWidth="2.5" 
                  fill="transparent"
                  strokeDasharray={`${2 * Math.PI * 44}`}
                  strokeDashoffset={`${2 * Math.PI * 44 * (1 - progress / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              
              <div className="absolute inset-4 border border-dashed border-indigo-500/20 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
              <div className="absolute inset-8 bg-[#07070b] border border-white/5 rounded-full shadow-inner flex flex-col justify-center items-center">
                <span className="text-4xl font-extralight tracking-tighter text-white font-mono tabular-nums">
                  {Math.floor(progress)}
                </span>
                <span className="text-[8px] font-mono text-white/30 tracking-widest uppercase mt-0.5">PCT</span>
              </div>
            </div>

            <div className="w-full flex flex-col gap-2.5 font-mono">
              <div className="w-full bg-[#07070b] border border-white/5 px-4 py-2.5 rounded-xl flex items-center justify-between">
                <span className="text-[10px] text-cyan-400 font-medium tracking-wider transition-all duration-150 animate-pulse">
                  {statusText}
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              </div>
            </div>

            <span className="text-[8px] font-mono tracking-[0.3em] text-white/20 uppercase">
              KINETIC_ENGINE_v5.0 // ONLINE
            </span>

          </div>
        </div>
      )}

      {/* --- READY APPLICATION INTERFACE --- */}
      {isSystemOnline && (
        <div className="w-full h-full animate-fade-in">
          <Scene stateRef={stateRef} />
          <UIOverlay stateRef={stateRef} />
        </div>
      )}
    </main>
  );
}