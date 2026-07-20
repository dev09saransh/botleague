import { useState } from 'react';

interface BracketNode {
  id: string;
  name: string;
  score?: number;
  winner?: boolean;
}

export default function Competitions() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [registeredMumbai, setRegisteredMumbai] = useState(false);
  const [registeredDelhi, setRegisteredDelhi] = useState(false);

  // Tournament Bracket node states
  const quarterFinals: BracketNode[] = [
    { id: 'qf1', name: 'Team Apex' },
    { id: 'qf2', name: 'Stardust' },
    { id: 'qf3', name: 'RoboKnights' },
    { id: 'qf4', name: 'Overdrive' },
  ];

  const semiFinals: BracketNode[] = [
    { id: 'sf1', name: 'Team Apex' },
    { id: 'sf2', name: 'RoboKnights' },
  ];

  const finals: BracketNode[] = [
    { id: 'f1', name: 'Team Apex' },
  ];

  return (
    <section id="events" className="px-12 py-16 bg-[#1A1919] border-b border-white/5">
      <h2 className="font-orbitron text-white text-3xl font-bold tracking-wider mb-8">COMPETITIONS & EVENTS</h2>

      <div className="grid grid-cols-12 gap-6">
        {/* LIVE NOW Column */}
        <div className="col-span-4">
          <h3 className="text-[#FF4C4C] font-orbitron text-sm font-bold tracking-wider mb-4 flex items-center gap-2">
            <span>LIVE NOW</span>
            <span className="w-2 h-2 bg-[#FF4C4C] rounded-full animate-ping" />
          </h3>
          <div className="border border-zinc-700 rounded-lg p-5 bg-[#1A1919] hover:border-zinc-500 transition-all duration-300 shadow-md">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white font-bold text-base">Bengaluru Regionals</span>
              <span className="bg-[#FF4C4C] text-white text-[10px] font-bold px-2 py-0.5 rounded animate-pulse">Ongoing</span>
            </div>
            <p className="text-zinc-400 text-sm mb-4">Live Match Bracket</p>
            <hr className="border-zinc-700 mb-4" />

            {/* Tournament bracket */}
            <div className="relative h-[180px]">
              {/* Quarter finals */}
              <div className="absolute left-0 top-0 flex flex-col gap-3">
                {quarterFinals.map((node) => (
                  <div
                    key={node.id}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className={`w-20 h-7 rounded-sm flex items-center justify-center text-[10px] font-bold select-none cursor-pointer transition-all duration-300 ${
                      hoveredNode === node.id || (node.id === 'qf1' && hoveredNode === 'sf1') || (node.id === 'qf1' && hoveredNode === 'f1')
                        ? 'bg-[#FF4C4C] text-white scale-105 shadow-[0_0_8px_#FF4C4C]'
                        : 'bg-zinc-700 text-zinc-300 hover:bg-zinc-600'
                    }`}
                  >
                    {node.name}
                  </div>
                ))}
              </div>

              {/* Semi finals */}
              <div className="absolute left-28 top-5 flex flex-col gap-12">
                {semiFinals.map((node) => (
                  <div
                    key={node.id}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className={`w-20 h-7 rounded-sm flex items-center justify-center text-[10px] font-bold select-none cursor-pointer transition-all duration-300 ${
                      hoveredNode === node.id || (node.id === 'sf1' && hoveredNode === 'f1') || (node.id === 'sf1' && hoveredNode === 'qf1')
                        ? 'bg-blue-600 text-white scale-105 shadow-[0_0_8px_#2563eb]'
                        : 'bg-zinc-600 text-zinc-300 hover:bg-zinc-500'
                    }`}
                  >
                    {node.name}
                  </div>
                ))}
              </div>

              {/* Finals */}
              <div className="absolute left-56 top-16">
                {finals.map((node) => (
                  <div
                    key={node.id}
                    onMouseEnter={() => setHoveredNode(node.id)}
                    onMouseLeave={() => setHoveredNode(null)}
                    className={`w-20 h-7 rounded-sm flex items-center justify-center text-[10px] font-bold select-none cursor-pointer transition-all duration-300 ${
                      hoveredNode === node.id || (hoveredNode === 'sf1') || (hoveredNode === 'qf1')
                        ? 'bg-yellow-600 text-white scale-105 shadow-[0_0_8px_#ca8a04]'
                        : 'bg-zinc-500 text-zinc-200 hover:bg-zinc-400'
                    }`}
                  >
                    🏆 {node.name}
                  </div>
                ))}
              </div>

              {/* Connector lines SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                {/* QF to SF lines */}
                <line x1="80" y1="14" x2="112" y2="32" stroke={hoveredNode === 'qf1' || hoveredNode === 'sf1' || hoveredNode === 'f1' ? '#FF4C4C' : '#555'} strokeWidth="1.5" className="transition-all duration-300" />
                <line x1="80" y1="44" x2="112" y2="32" stroke="#555" strokeWidth="1" />
                <line x1="80" y1="84" x2="112" y2="100" stroke="#555" strokeWidth="1" />
                <line x1="80" y1="114" x2="112" y2="100" stroke="#555" strokeWidth="1" />
                {/* SF to F lines */}
                <line x1="192" y1="32" x2="224" y2="72" stroke={hoveredNode === 'qf1' || hoveredNode === 'sf1' || hoveredNode === 'f1' ? '#2563eb' : '#555'} strokeWidth="1.5" className="transition-all duration-300" />
                <line x1="192" y1="100" x2="224" y2="72" stroke="#555" strokeWidth="1" />
              </svg>
            </div>
          </div>
        </div>

        {/* UPCOMING Column */}
        <div className="col-span-4">
          <h3 className="text-white font-orbitron text-sm font-bold tracking-wider mb-4">UPCOMING</h3>
          <div className="space-y-4">
            {/* Event in Mumbai */}
            <div className="border border-zinc-700 rounded-lg p-5 bg-[#1A1919] hover:border-zinc-500 transition-all duration-300 shadow-md">
              <h4 className="text-white font-bold text-base mb-3">Event in Mumbai</h4>
              <div className="flex gap-6 text-sm mb-4">
                <div><span className="text-zinc-400 block text-xs">Date</span><span className="text-white">11/11/25</span></div>
                <div><span className="text-zinc-400 block text-xs">Location</span><span className="text-white">BKC</span></div>
                <div><span className="text-zinc-400 block text-xs">Category</span><span className="text-white">Lorem</span></div>
              </div>
              <button
                onClick={() => setRegisteredMumbai(!registeredMumbai)}
                className={`w-full font-bold text-sm py-2.5 rounded transition duration-300 cursor-pointer ${
                  registeredMumbai
                    ? 'bg-green-600 text-white shadow-[0_0_10px_rgba(22,163,74,0.4)]'
                    : 'bg-[#FF4C4C] text-white hover:bg-[#cc3c3c]'
                }`}
              >
                {registeredMumbai ? '✓ REGISTERED' : 'REGISTER'}
              </button>
            </div>
            {/* Event in Delhi */}
            <div className="border border-zinc-700 rounded-lg p-5 bg-[#1A1919] hover:border-zinc-500 transition-all duration-300 shadow-md">
              <h4 className="text-white font-bold text-base mb-3">Event in Delhi</h4>
              <div className="flex gap-6 text-sm mb-4">
                <div><span className="text-zinc-400 block text-xs">Date</span><span className="text-white">11/11/25</span></div>
                <div><span className="text-zinc-400 block text-xs">Location</span><span className="text-white">BKC</span></div>
                <div><span className="text-zinc-400 block text-xs">Category</span><span className="text-white">Lorem</span></div>
              </div>
              <button
                onClick={() => setRegisteredDelhi(!registeredDelhi)}
                className={`w-full font-bold text-sm py-2.5 rounded transition duration-300 cursor-pointer ${
                  registeredDelhi
                    ? 'bg-green-600 text-white shadow-[0_0_10px_rgba(22,163,74,0.4)]'
                    : 'bg-[#FF4C4C] text-white hover:bg-[#cc3c3c]'
                }`}
              >
                {registeredDelhi ? '✓ REGISTERED' : 'REGISTER'}
              </button>
            </div>
          </div>
        </div>

        {/* PAST RESULTS Column */}
        <div className="col-span-4">
          <h3 className="text-white font-orbitron text-sm font-bold tracking-wider mb-4">PAST RESULTS</h3>
          <div className="space-y-0">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className="border-b border-zinc-700 py-4 hover:bg-white/5 px-2 transition-all duration-300 rounded cursor-pointer group"
              >
                <h4 className="text-white font-bold text-base group-hover:text-[#FF4C4C] transition duration-300">Bengaluru Regionals</h4>
                <p className="text-zinc-400 text-sm">Lorem Ipsum</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
