"use client";

import { useState, useEffect } from "react";
import { Users, Zap, Bot, Layers } from "lucide-react";

// Facts from the game's own code (server/index.js and shared/economy.js). Never invent players or live activity here.
const TICKER_ITEMS = [
  { icon: <Users size={14} className="text-sky-400" />, text: "Up to 7 players in one room" },
  { icon: <Bot size={14} className="text-emerald-400" />, text: "Friends missing? Bots fill the empty seats" },
  { icon: <Layers size={14} className="text-amber-400" />, text: "8 move packs, from Classic to Shadow Ninja" },
  { icon: <Zap size={14} className="text-amber-500 fill-amber-400" />, text: "You get 2.5 seconds, plus 1.3 for every move" },
];

export function LiveTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % TICKER_ITEMS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const current = TICKER_ITEMS[index];

  return (
    <div className="w-full bg-[#1d1340] text-white py-2 px-4 border-y border-[#1d1340] overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-bold">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[10px] tracking-wider uppercase font-black text-amber-400">
            Good to know:
          </span>
        </div>

        <div key={index} className="anim-ticker flex items-center gap-2 min-w-0">
          {current.icon}
          <span className="truncate max-w-[260px] sm:max-w-none text-slate-200">
            {current.text}
          </span>
        </div>

        <div className="hidden sm:inline-flex text-[11px] font-black text-slate-400">
          Android Exclusive
        </div>
      </div>
    </div>
  );
}
