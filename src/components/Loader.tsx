"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [complete, setComplete] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Shorter, snappier loading time for a minimal feel
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setComplete(true), 800);
    }, 2200);

    return () => clearTimeout(timer);
  }, []);

  if (complete) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0a0a0a] transition-all duration-1000 ease-in-out ${
        fadeOut ? "opacity-0 invisible scale-95" : "opacity-100 visible"
      }`}
    >
      <div className="relative flex flex-col items-center">
        {/* Minimalist Logo Glow */}
        <div className="relative group mb-8">
          <div className="absolute -inset-10 bg-primary/10 rounded-full blur-[80px] opacity-20 animate-pulse" />
          <img 
            src="/logo-white.png" 
            alt="Suchna Tech" 
            className="w-32 h-auto relative opacity-90 brightness-110"
          />
        </div>

        {/* Ultra-Thin Precision Progress Line */}
        <div className="w-48 h-[1px] bg-white/5 relative overflow-hidden">
          <div 
            className="absolute inset-y-0 left-0 bg-primary/60 transition-all duration-[1.8s] ease-out-quint"
            style={{ 
                width: fadeOut ? '100%' : '60%',
                animation: fadeOut ? 'none' : 'loading-shimmer 2s infinite linear'
            }}
          />
        </div>
        
        {/* Subtle Node Status */}
        <div className="mt-4 flex items-center gap-3">
           <span className="w-1 h-1 rounded-full bg-primary/40 animate-ping" />
           <span className="font-mono text-[0.6rem] tracking-[0.5em] text-on-surface-variant/40 uppercase">HALOL_SYNC_01</span>
        </div>
      </div>

      {/* Extreme Corner Data (Minimalist Aesthetic) */}
      <div className="absolute bottom-12 right-12 font-mono text-[0.45rem] tracking-widest text-on-surface-variant/20 uppercase">
        Ver_2.0.4 // Arch_Labs
      </div>

      <style jsx global>{`
        @keyframes loading-shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .ease-out-quint {
            transition-timing-function: cubic-bezier(0.23, 1, 0.32, 1);
        }
      `}</style>
    </div>
  );
}
