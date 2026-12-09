import { Eye, Zap, Trophy, ShieldCheck, Star, Coins, Check } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      tag: "THE SEQUENCE",
      title: "Watch The Leader",
      desc: "One player takes center stage as the leader and executes an action-packed string of moves — Jumps, Spins, Crouches, Waves, Kicks, and Punches. Keep your eyes locked on the sequence!",
      color: "bg-sky-100 text-sky-800 border-sky-300",
      icon: <Eye className="w-8 h-8 text-sky-700" />,
    },
    {
      num: "02",
      tag: "REACTION WINDOW",
      title: "Copy In Exact Order",
      desc: "When the replay ends, everyone copies the exact sequence from memory before the timer runs out (2.5 seconds plus 1.3 seconds per move). One wrong move and you fall for that round.",
      color: "bg-amber-100 text-amber-800 border-amber-300",
      icon: <Zap className="w-8 h-8 text-amber-700 fill-amber-400" />,
    },
    {
      num: "03",
      tag: "VICTORY & REWARDS",
      title: "Claim The Podium",
      desc: "Everyone takes turns as leader. Score the most points over all rounds to win the match, earn Mimic Coins, climb the weekly leaderboard and unlock career rewards.",
      color: "bg-emerald-100 text-emerald-800 border-emerald-300",
      icon: <Trophy className="w-8 h-8 text-emerald-700 fill-emerald-400" />,
    },
  ];

  return (
    <section id="how-to-play" className="py-20 relative bg-white/70 border-y-[3px] border-[#1d1340]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16" data-reveal="up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffc93c] border-2 border-[#1d1340] text-xs sm:text-sm font-black text-[#1d1340] shadow-[0_2px_0_#1d1340] mb-4">
            <ShieldCheck className="w-4 h-4 text-[#1d1340]" />
            <span>SIMPLE RULES · HIGH TENSION</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#1d1340] tracking-tight mb-4">
            How To Play & Win
          </h2>
          <p className="text-[#4a3f7a] text-base sm:text-lg font-medium">
            Fast memory, razor reflexes, and pure composure. Every round stacks more moves into the sequence until only one copycat stands!
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-3 gap-8" data-stagger="140">
          {steps.map((s) => (
            <div
              key={s.num}
              className="game-card lift-card group p-6 sm:p-8 relative flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="group-hover-wiggle p-3 rounded-2xl bg-white border-2 border-[#1d1340] shadow-[0_2px_0_#1d1340]">
                    {s.icon}
                  </div>
                  <span className="group-hover-hop font-mono text-3xl font-black text-[#1d1340]/25 transition-colors group-hover:text-[#ff5d8f]">
                    {s.num}
                  </span>
                </div>
                
                <span className={`inline-block px-3 py-1 rounded-full border text-[11px] font-black uppercase tracking-wider mb-3 ${s.color}`}>
                  {s.tag}
                </span>

                <h3 className="text-2xl font-black text-[#1d1340] mb-3">
                  {s.title}
                </h3>

                <p className="text-[#4a3f7a] text-sm sm:text-base leading-relaxed font-medium">
                  {s.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t-2 border-[#1d1340]/10 flex items-center gap-2 text-xs font-bold text-[#1d1340]">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Pure skill & pattern recall</span>
              </div>
            </div>
          ))}
        </div>


        {/* Points & coins: kept in sync with the game (server/index.js scoring, shared/economy.js REWARDS) */}
        <div id="rules" className="grid md:grid-cols-2 gap-8 mt-12" data-stagger="120">
          <div className="game-card p-6 sm:p-8 bg-white">
            <h3 className="text-2xl font-black text-[#1d1340] mb-4 flex items-center gap-2.5">
              <Star className="w-6 h-6 text-amber-500 fill-amber-400 shrink-0" />
              <span>How points work</span>
            </h3>
            <table className="w-full text-sm sm:text-base text-[#4a3f7a] font-medium">
              <tbody>
                {[
                  ["Copy the sequence correctly", "+1 point"],
                  ["First player to finish copying", "+2 points"],
                  ["Leader: for every player who falls", "+1 point"],
                  ["Leader makes no moves (AFK)", "everyone else +2"],
                  ["Tie for first place", "no single winner"],
                ].map(([a, b]) => (
                  <tr key={a} className="border-b border-dashed border-[#1d1340]/15">
                    <td className="py-2">{a}</td>
                    <td className="py-2 text-right font-black text-[#1d1340] whitespace-nowrap">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-[#4a3f7a]">Every player leads the same number of rounds, in a random order, so the match is fair.</p>
          </div>
          <div className="game-card p-6 sm:p-8 bg-white">
            <h3 className="text-2xl font-black text-[#1d1340] mb-4 flex items-center gap-2.5">
              <Coins className="w-6 h-6 text-amber-600 shrink-0" />
              <span>How coins work</span>
            </h3>
            <table className="w-full text-sm sm:text-base text-[#4a3f7a] font-medium">
              <tbody>
                {[
                  ["Each correct copy", "10 coins"],
                  ["Leader, per player fooled", "5 coins"],
                  ["Finish a match", "20 coins"],
                  ["Win the match", "+50 coins"],
                ].map(([a, b]) => (
                  <tr key={a} className="border-b border-dashed border-[#1d1340]/15">
                    <td className="py-2">{a}</td>
                    <td className="py-2 text-right font-black text-[#1d1340] whitespace-nowrap">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-sm text-[#4a3f7a]">Equipped characters, toppers, charms, titles and auras add their % bonus. VIP doubles match coins.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
