import { Award, Scale, Briefcase, Zap } from 'lucide-react';
import { useState } from 'react';

const advantages = [
  { icon: Award, title: 'NATIONAL RECOGNITION', desc: '"Benchmark your skills on India\'s official robotics leaderboard."' },
  { icon: Scale, title: 'FAIR JUDGING', desc: '"Compete with confidence under standardized, expert-led evaluation."' },
  { icon: Briefcase, title: 'CAREER OPS', desc: '"Bridge the gap between arena victories and top-tier tech placements."' },
  { icon: Zap, title: 'HIGH - ENERGY ECO', desc: '"Join a nationwide community of elite innovators and robotics athletes."' },
];

const page1Players = [
  { rank: '01', name: 'Alpha Bot', score: 508754, top: true },
  { rank: '02', name: 'Cypher Prime', score: 22000 },
  { rank: '03', name: 'Omega Forge', score: 20030 },
  { rank: '04', name: 'Delta Striker', score: 19500 },
  { rank: '05', name: 'Zephyr Wing', score: 15060 },
  { rank: '06', name: 'Titan Core', score: 13865 },
  { rank: '07', name: 'Sigma Wave', score: 10954 },
  { rank: '08', name: 'Overlord', score: 9057 },
];

const page2Players = [
  { rank: '09', name: 'Ghost Rider', score: 8550 },
  { rank: '10', name: 'Circuit Breaker', score: 8200 },
  { rank: '11', name: 'Phantom', score: 7900 },
  { rank: '12', name: 'Quantum Bot', score: 7500 },
  { rank: '13', name: 'Hydra Claw', score: 7100 },
  { rank: '14', name: 'Razor Edge', score: 6800 },
  { rank: '15', name: 'Vector X', score: 6400 },
  { rank: '16', name: 'Nebula', score: 6100 },
];

const page3Players = [
  { rank: '17', name: 'Echo Golem', score: 5800 },
  { rank: '18', name: 'Ares 3', score: 5400 },
  { rank: '19', name: 'Apex Hunter', score: 5100 },
  { rank: '20', name: 'Sentinel', score: 4800 },
  { rank: '21', name: 'Frostbite', score: 4500 },
  { rank: '22', name: 'Vortex', score: 4100 },
  { rank: '23', name: 'Talon Claw', score: 3800 },
  { rank: '24', name: 'Banshee', score: 3200 },
];

const pages = [page1Players, page2Players, page3Players];

export default function LeagueAdvantage() {
  const [currentPage, setCurrentPage] = useState(0);
  const [hoveredAdvantage, setHoveredAdvantage] = useState<number | null>(null);

  const players = pages[currentPage];
  const topPlayer = players[0];

  return (
    <section id="ranks" className="py-16 px-12 bg-[#1A1919] border-b border-white/5">
      <div className="grid grid-cols-12 gap-8">
        {/* Left: Why Register */}
        <div className="col-span-7">
          <p className="text-[#FF4C4C] font-orbitron text-sm font-bold tracking-wider mb-1">WHY REGISTER ?</p>
          <h2 className="font-orbitron text-white text-3xl font-bold tracking-wider mb-10">THE LEAGUE ADVANTAGE</h2>

          <div className="space-y-8">
            {advantages.map((adv, i) => {
              const Icon = adv.icon;
              const isHovered = hoveredAdvantage === i;
              return (
                <div
                  key={i}
                  onMouseEnter={() => setHoveredAdvantage(i)}
                  onMouseLeave={() => setHoveredAdvantage(null)}
                  className="flex items-start gap-5 cursor-pointer select-none group"
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 transition-all duration-300 ${
                    isHovered ? 'bg-[#FF4C4C] scale-105 shadow-[0_0_15px_rgba(255,76,76,0.3)]' : 'bg-[#FF4C4C]/15'
                  }`}>
                    <Icon className={`w-6 h-6 transition-colors duration-300 ${isHovered ? 'text-white' : 'text-[#FF4C4C]'}`} />
                  </div>
                  <div>
                    <h3 className={`font-orbitron text-sm font-bold tracking-wider mb-1 transition-colors duration-300 ${
                      isHovered ? 'text-[#FF4C4C]' : 'text-white'
                    }`}>{adv.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-200 transition duration-300">{adv.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Leaderboard with interactive dots */}
        <div className="col-span-5">
          <div className="relative rounded-xl overflow-hidden border border-zinc-700 bg-[#111] hover:border-zinc-500 transition-all duration-500 shadow-xl">
            {/* Circuit board background effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg width="100%" height="100%" viewBox="0 0 300 500" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="3" fill="#4488ff"/>
                <circle cx="250" cy="80" r="3" fill="#4488ff"/>
                <circle cx="150" cy="450" r="4" fill="#4488ff"/>
                <line x1="50" y1="50" x2="150" y2="100" stroke="#4488ff" strokeWidth="0.5"/>
                <line x1="250" y1="80" x2="150" y2="100" stroke="#4488ff" strokeWidth="0.5"/>
                <line x1="150" y1="100" x2="150" y2="450" stroke="#4488ff" strokeWidth="0.5"/>
              </svg>
            </div>

            <div className="relative z-10 p-5">
              <h3 className="font-orbitron text-white text-sm font-bold tracking-wider text-center mb-6">LEADERBOARD</h3>

              {/* Top player */}
              <div className="flex flex-col items-center mb-6 transition-all duration-500 animate-fade-in key={currentPage}">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(234,179,8,0.3)] animate-pulse">
                  <span className="text-xl">🤖</span>
                </div>
                <p className="text-zinc-400 text-xs">#{topPlayer.rank} · {topPlayer.name}</p>
                <p className="font-orbitron text-white text-xl font-bold">{topPlayer.score.toLocaleString()}</p>
              </div>

              {/* Other ranks */}
              <div className="space-y-2 min-h-[280px]">
                {players.slice(1).map((p, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 bg-gradient-to-r from-purple-900/30 via-blue-900/20 to-purple-900/30 border border-purple-500/20 rounded-lg px-3 py-2 hover:scale-[1.02] hover:border-purple-500/50 transition-all duration-300 cursor-pointer"
                  >
                    <span className="text-zinc-400 text-xs font-bold w-6">{p.rank}</span>
                    <div className="w-6 h-6 rounded-full bg-purple-600/30 flex items-center justify-center">
                      <span className="text-xs">🤖</span>
                    </div>
                    <span className="text-white text-sm flex-1">{p.name}</span>
                    <span className="text-zinc-300 text-xs font-bold">{p.score.toLocaleString()}</span>
                    <div className="w-5 h-5 rounded-full bg-pink-500/30 flex items-center justify-center shadow-[0_0_5px_rgba(236,72,153,0.3)]">
                      <span className="text-[8px]">🏆</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom glow dots pagination controls */}
            <div className="flex justify-center gap-4 pb-5 relative z-20">
              {pages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(idx)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                    currentPage === idx
                      ? 'bg-[#FF4C4C] scale-125 shadow-[0_0_8px_#FF4C4C]'
                      : 'bg-zinc-600 hover:bg-zinc-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
