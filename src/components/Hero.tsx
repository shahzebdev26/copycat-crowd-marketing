"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Check, ArrowRight, Users } from "lucide-react";

const HERO_VIEWS = [
  {
    id: "copy",
    label: "Copy Round",
    tag: "Copy It!",
    src: "/images/game/copy-round.webp",
    desc: "Copy the leader's moves in the same order before the timer runs out.",
  },
  {
    id: "lobby",
    label: "Party Lobby",
    tag: "Up to 7 Players",
    src: "/images/game/party-lobby.webp",
    desc: "Share your room code with friends or fill the seats with bots.",
  },
  {
    id: "results",
    label: "Match Results",
    tag: "Most Points Wins",
    src: "/images/game/match-results.webp",
    desc: "Score the most points over all rounds to win the match.",
  },
];

const AUTO_MS = 5000;

export function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const [auto, setAuto] = useState(true);
  const currentView = HERO_VIEWS[activeTab];

  // Auto-advance the game views until the visitor picks one (off for reduced motion).
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActiveTab((i) => (i + 1) % HERO_VIEWS.length), AUTO_MS);
    return () => clearTimeout(t);
  }, [auto, activeTab]);

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36 pb-16 sm:pb-24">
      
      {/* Background Soft Glow & Dot Pattern */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-16 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-b from-sky-200/50 via-cyan-100/30 to-transparent blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Headline, Copy & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            
            {/* Top Pill Tag */}
            <div className="hero-pop inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#1d1340] shadow-[0_2px_0_#1d1340] text-xs font-black text-[#1d1340] mb-6">
              <span className="grid size-4 place-items-center rounded-full bg-amber-400 text-[#1d1340]">
                <Sparkles size={10} className="fill-[#1d1340]" />
              </span>
              <span>Free to Play · Real-Time 7-Player Party Battle · Android</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[4.2rem] font-black tracking-tight leading-[1.04] text-[#1d1340] mb-6">
              <span className="hero-in inline-block" style={{ ["--d" as string]: "80ms" }}>Watch. Memorize.</span>{" "}
              <span className="hero-in inline-block text-shimmer text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-rose-500 to-sky-500" style={{ ["--d" as string]: "180ms" }} data-loop>
                Copy The Moves.
              </span>
            </h1>

            {/* Description */}
            <p className="hero-in text-base sm:text-lg lg:text-xl text-[#4a3f7a] font-medium max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed" style={{ ["--d" as string]: "280ms" }}>
              Jump into a room with up to 7 players! Watch the round leader perform an action-packed string of moves, then copy the sequence in exact order before the timer runs out. One wrong move and you're out of the round. Score the most points to claim the crown.
            </p>

            {/* Action Buttons */}
            <div className="hero-in flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8" style={{ ["--d" as string]: "380ms" }}>
              
              {/* Google Play Store Badge Button */}
              <a
                href="https://play.google.com/store/apps/details?id=com.hasan.copycatcrowd"
                target="_blank"
                rel="noopener noreferrer"
                className="game-btn game-btn-yellow btn-breathe btn-shine h-[60px] min-h-[60px] text-base sm:text-lg px-6 sm:px-8 rounded-2xl group shadow-[0_5px_0_#1d1340] inline-flex items-center justify-center"
              >
                <svg className="w-6 h-6 fill-[#1d1340] group-hover:scale-110 transition-transform shrink-0" viewBox="0 0 24 24">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a2.038 2.038 0 0 1-.61-.926V2.74c0-.348.21-.664.61-.926zm11.396 11.397L17.5 14.62l-12.756 7.37a1.94 1.94 0 0 1-1.135.197l11.396-11.396zM18.87 13.23l2.846-1.644c.85-.49.85-1.282 0-1.772L18.87 8.17l-2.484 2.485 2.484 2.575zm-3.865-4.043L3.609 1.814a1.94 1.94 0 0 1 1.135.197L17.5 9.38l-2.495 2.407-1.396-1.396z"/>
                </svg>
                <div className="text-left leading-none">
                  <span className="block text-[10px] tracking-widest uppercase font-black text-[#1d1340]/70 mb-0.5">
                    GET IT ON
                  </span>
                  <span className="block text-base sm:text-lg font-black text-[#1d1340]">
                    Google Play
                  </span>
                </div>
              </a>

              {/* See How It Works Button */}
              <Link
                href="/#how-to-play"
                className="game-btn game-btn-white group h-[60px] min-h-[60px] text-base sm:text-lg px-6 sm:px-8 rounded-2xl inline-flex items-center justify-center gap-2 hover:bg-slate-50 shadow-[0_5px_0_#1d1340]"
              >
                <span>How to Play</span>
                <ArrowRight size={18} className="shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Trust Checks Row */}
            <ul className="hero-in flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm font-bold text-[#4a3f7a]" style={{ ["--d" as string]: "480ms" }}>
              <li className="inline-flex items-center gap-1.5">
                <Check size={16} className="text-emerald-600 stroke-[3]" /> Instant Guest Play
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Check size={16} className="text-emerald-600 stroke-[3]" /> 7-Player Matchmaking
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Check size={16} className="text-emerald-600 stroke-[3]" /> 100% Free to Play
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Check size={16} className="text-emerald-600 stroke-[3]" /> Zero Pay-to-Win
              </li>
            </ul>

          </div>

          {/* Right Column: High-End Live Game Window Mockup */}
          <div className="hero-card lg:col-span-5 relative mt-4 lg:mt-0" style={{ ["--d" as string]: "300ms" }} data-loop>
            
            {/* Top-Right Floating Chip */}
            <div className="float-soft absolute -top-4 -right-2 z-20 hidden sm:flex items-center gap-2 rounded-xl border-2 border-[#1d1340] bg-white py-1.5 px-3.5 text-xs font-black text-[#1d1340] shadow-[0_3px_0_#1d1340]">
              <Users size={14} className="text-sky-600" />
              <span>7 Players Active</span>
            </div>

            {/* Main Window Frame Container */}
            <div className="game-card overflow-hidden bg-white shadow-2xl relative">
              
              {/* Window Chrome Top Bar */}
              <div className="flex h-11 items-center justify-between border-b-2 border-[#1d1340]/15 bg-slate-50 px-4">
                <div className="flex items-center gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-rose-400 border border-[#1d1340]/40" />
                  <span className="size-2.5 rounded-full bg-amber-400 border border-[#1d1340]/40" />
                  <span className="size-2.5 rounded-full bg-emerald-400 border border-[#1d1340]/40" />
                </div>
                
                {/* Centered Room Pill with Live Pulse */}
                <div className="inline-flex items-center gap-2 rounded-full bg-white border border-[#1d1340]/20 px-3 py-1 text-[11px] font-black text-[#1d1340] shadow-sm">
                  <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Room #2847 · Round 4/5</span>
                </div>

                <div className="text-[11px] font-black text-slate-400">
                  6.4s
                </div>
              </div>

              {/* View Switcher Tabs Bar */}
              <div className="relative grid grid-cols-3 border-b border-[#1d1340]/10 bg-slate-100/70 p-1.5 gap-1 text-xs font-black" role="tablist" aria-label="Game views">
                <span
                  aria-hidden
                  className="absolute top-1.5 bottom-1.5 left-1.5 rounded-lg bg-white border border-[#1d1340]/30 shadow-sm transition-transform duration-300 ease-[cubic-bezier(.34,1.56,.64,1)]"
                  style={{ width: "calc((100% - 0.75rem - 0.5rem) / 3)", transform: `translateX(calc(${activeTab} * (100% + 0.25rem)))` }}
                />
                {HERO_VIEWS.map((v, idx) => (
                  <button
                    key={v.id}
                    role="tab"
                    aria-selected={activeTab === idx}
                    onClick={() => { setAuto(false); setActiveTab(idx); }}
                    className={`relative z-10 py-1.5 px-2 rounded-lg transition-colors text-center ${
                      activeTab === idx ? "text-[#1d1340]" : "text-slate-500 hover:text-[#1d1340]"
                    }`}
                  >
                    {v.label}
                  </button>
                ))}
              </div>

              {/* Game View Display Aspect */}
              <div className="relative aspect-[1600/739] w-full bg-slate-900 overflow-hidden">
                {HERO_VIEWS.map((v, idx) => (
                  <Image
                    key={v.id}
                    src={v.src}
                    alt={`Copycat Crowd ${v.label.toLowerCase()} screenshot`}
                    fill
                    className={`object-cover transition-[opacity,transform] duration-500 ease-out ${
                      activeTab === idx ? "opacity-100 scale-100" : "opacity-0 scale-[1.04]"
                    }`}
                    sizes="(max-width: 1024px) 100vw, 600px"
                    priority={idx === 0}
                  />
                ))}
                {auto && (
                  <span key={activeTab} aria-hidden className="progress-bar absolute top-0 left-0 right-0 h-1 bg-amber-400/90 z-10" style={{ ["--dur" as string]: `${AUTO_MS}ms` }} />
                )}

              </div>

              {/* Caption strip, below the screenshot so it never covers the game */}
              <div className="flex items-center gap-3 px-3.5 py-2.5 bg-[#1d1340] text-white border-t-2 border-[#1d1340] min-h-[58px]">
                <div key={currentView.id} className="anim-ticker min-w-0">
                  <span className="text-[10px] font-black tracking-wider uppercase text-amber-300 block">
                    {currentView.tag}
                  </span>
                  <span className="text-xs font-bold text-slate-200 block leading-snug">
                    {currentView.desc}
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
