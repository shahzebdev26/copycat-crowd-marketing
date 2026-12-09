"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { FAQS } from "./faqData";

export function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 relative bg-white/70 border-t-[3px] border-[#1d1340]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 border-2 border-[#1d1340] text-xs sm:text-sm font-black text-[#1d1340] shadow-[0_2px_0_#1d1340] mb-4">
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#1d1340] tracking-tight mb-4">
            Got Questions?
          </h2>
          <p className="text-[#4a3f7a] text-base sm:text-lg font-medium">
            Everything you need to know about moves, multiplayer rules, and customizing your character.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4" data-stagger="60">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq.q}
                className="game-card p-5 sm:p-6 cursor-pointer bg-white"
                onClick={() => toggle(idx)}
              >
                <div
                  className="flex items-center justify-between gap-4"
                  role="button"
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(idx); } }}
                >
                  <h3 className="font-black text-base sm:text-lg text-[#1d1340]">
                    {faq.q}
                  </h3>
                  <div
                    className={`shrink-0 p-1.5 rounded-full border-2 border-[#1d1340] transition-[transform,background-color] duration-300 ease-[cubic-bezier(.34,1.56,.64,1)] ${
                      isOpen ? "rotate-180 bg-[#ffc93c]" : "bg-slate-100"
                    }`}
                  >
                    <ChevronDown size={18} />
                  </div>
                </div>

                {/* always in the HTML (good for search engines); opens with a smooth height animation */}
                <div className={`accordion-body ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
                  <div>
                    <p className="mt-4 pt-4 border-t-2 border-[#1d1340]/10 text-sm sm:text-base text-[#4a3f7a] font-medium leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
