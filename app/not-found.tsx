// @ts-nocheck
"use client";

import { useEffect, useState } from "react";

const particles = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: `${Math.random() * 8}s`,
  duration: `${6 + Math.random() * 8}s`,
  size: `${1 + Math.random() * 3}px`,
}));

export default function NotFound() {
  const [typed, setTyped] = useState("");
  const fullText = "ERROR: Requested resource not found at this path.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050508] text-[#e8e8f0] font-mono overflow-hidden flex items-center justify-center px-6">
      
      {/* Grid background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,245,212,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,212,0.03) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Scanlines */}
      <div
        className="fixed inset-0 pointer-events-none z-10"
        style={{
          background: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.08) 2px, rgba(0,0,0,0.08) 4px)`,
        }}
      />

      {/* Glow blob */}
      <div
        className="fixed rounded-full pointer-events-none animate-pulse"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(255,60,110,0.12) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Corner decorations */}
      <div className="fixed top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-[#00f5d4] opacity-40" />
      <div className="fixed top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-[#00f5d4] opacity-40" />
      <div className="fixed bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-[#00f5d4] opacity-40" />
      <div className="fixed bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-[#00f5d4] opacity-40" />

      {/* Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-[#00f5d4] opacity-0 animate-bounce"
            style={{
              left: p.left,
              bottom: 0,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-20 flex flex-col items-center text-center">

        {/* 404 glitch number */}
        <div
          className="select-none leading-none font-black tracking-tighter"
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "clamp(120px, 20vw, 220px)",
            color: "transparent",
            WebkitTextStroke: "2px #ff3c6e",
            animation: "flicker 8s steps(1) infinite",
          }}
        >
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@800;900&display=swap');
            @keyframes flicker {
              0%,95%,100%{opacity:1}96%{opacity:.7}97%{opacity:1}98%{opacity:.5}99%{opacity:1}
            }
            @keyframes glitch {
              0%,90%,100%{transform:translateX(0);opacity:0}
              92%{transform:translateX(-6px);opacity:.6}
              94%{transform:translateX(6px);opacity:.4}
              96%{transform:translateX(-3px);opacity:.6}
              98%{transform:translateX(0);opacity:0}
            }
            @keyframes scan-line {
              0%{transform:translateX(-100%)}100%{transform:translateX(100%)}
            }
            .glitch-wrap { position: relative; display: inline-block; }
            .glitch-wrap::before {
              content:'404'; position:absolute; inset:0;
              color:#ff3c6e;
              clip-path:polygon(0 30%,100% 30%,100% 50%,0 50%);
              transform:translateX(-4px); opacity:.5;
              animation:glitch 4s steps(1) infinite;
            }
            .glitch-wrap::after {
              content:'404'; position:absolute; inset:0;
              color:#00f5d4;
              clip-path:polygon(0 60%,100% 60%,100% 75%,0 75%);
              transform:translateX(4px); opacity:.5;
              animation:glitch 4s steps(1) infinite reverse;
            }
            .terminal-scan::before {
              content:''; position:absolute; top:0; left:0; right:0; height:1px;
              background:linear-gradient(90deg,transparent,#00f5d4,transparent);
              animation:scan-line 3s linear infinite;
            }
          `}</style>
          <span className="glitch-wrap">404</span>
        </div>

        {/* Status bar */}
        <div className="flex items-center gap-3 my-4 text-[11px] tracking-widest text-[#4a4a6a] uppercase">
          <span
            className="w-2 h-2 rounded-full bg-[#ff3c6e] animate-ping"
            style={{ boxShadow: "0 0 10px #ff3c6e" }}
          />
          <span>HTTP STATUS CODE</span>
          <span className="text-[#ff3c6e]">404</span>
          <span>NOT FOUND</span>
        </div>

        {/* Title */}
        <h1
          className="font-black text-[#e8e8f0] mb-3"
          style={{
            fontFamily: "Syne, sans-serif",
            fontSize: "clamp(20px, 3vw, 32px)",
            letterSpacing: "-0.5px",
          }}
        >
          Sahifa topilmadi
        </h1>

        {/* Subtitle */}
        <p className="text-[#4a4a6a] text-[13px] tracking-wide leading-relaxed mb-8">
          Siz qidirayotgan sahifa o'chirilgan,
          <br />
          ko'chirilgan yoki hech qachon mavjud bo'lmagan.
        </p>

        {/* Terminal */}
        <div className="terminal-scan relative bg-[#0d0d14] border border-[rgba(0,245,212,0.15)] border-l-[3px] border-l-[#00f5d4] px-5 py-3 text-[12px] text-[#00f5d4] mb-8 tracking-wide overflow-hidden w-full max-w-md text-left">
          <span className="text-[#4a4a6a]">$ </span>
          {typed}
          <span className="inline-block w-2 h-3.5 bg-[#00f5d4] ml-0.5 align-middle animate-pulse" />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 flex-wrap justify-center">
          
           <a href="/" className="bg-[#ff3c6e] text-white px-8 py-3.5 text-[13px] tracking-widest uppercase transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(255,60,110,0.4)]" style={{ clipPath: "polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)" }}>
            ← Bosh sahifaga
          </a>
          <button
            onClick={() => window.history.back()}
            className="bg-transparent text-[#00f5d4] border border-[rgba(0,245,212,0.4)] px-8 py-3.5 text-[13px] tracking-widest uppercase transition-all duration-200 hover:bg-[rgba(0,245,212,0.08)] hover:shadow-[0_0_20px_rgba(0,245,212,0.15)]"
          >
            Orqaga
          </button>
        </div>
      </div>
    </div>
  );
}