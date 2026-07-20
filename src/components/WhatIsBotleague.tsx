export default function WhatIsBotleague() {
  const pillars = [
    { num: '1.', title: 'STRUCTURED EVENTS', desc: '"From one-off events to a year-round competitive season."' },
    { num: '2.', title: 'DIGITAL IDENTITY', desc: '"Your professional robotics legacy, tracked and verified."' },
    { num: '3.', title: 'NATIONAL RANKING', desc: '"Benchmark your skills against the best engineers in India."' },
    { num: '4.', title: 'CAREER PATHWAY', desc: '"Turning arena victories into real-world industry opportunities."' },
  ];

  return (
    <section id="community" className="py-16 px-12 bg-[#1A1919] border-b border-white/5">
      <h2 className="font-orbitron text-white text-2xl font-bold tracking-wider mb-10">WHAT IS BOTLEAGUE?</h2>

      <div className="grid grid-cols-12 gap-8">
        {/* Left: 4 pillars in 2x2 grid */}
        <div className="col-span-7 grid grid-cols-2 gap-x-12 gap-y-10">
          {pillars.map((p, idx) => (
            <div
              key={idx}
              className="group cursor-pointer select-none"
            >
              <p className="text-[#FF4C4C] font-orbitron text-2xl font-bold mb-1 group-hover:scale-110 group-hover:text-white transition duration-300 origin-left">
                {p.num}
              </p>
              <h3 className="font-orbitron text-white text-sm font-bold tracking-wider mb-2 group-hover:text-[#FF4C4C] transition duration-300">
                {p.title}
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed transition duration-300 group-hover:text-zinc-200">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Right: Tech network illustration with glowing active indicators */}
        <div className="col-span-5 flex items-center justify-center relative group/svg">
          {/* Subtle glow background */}
          <div className="absolute inset-0 bg-[#FF4C4C]/5 rounded-full filter blur-xl opacity-0 group-hover/svg:opacity-100 transition duration-1000" />
          <svg width="240" height="200" viewBox="0 0 240 200" fill="none" className="relative z-10" xmlns="http://www.w3.org/2000/svg">
            {/* Clipboard */}
            <rect x="20" y="60" width="45" height="55" rx="4" stroke="#555" strokeWidth="1.5" className="group-hover/svg:stroke-[#FF4C4C] transition duration-500" fill="none"/>
            <rect x="32" y="55" width="20" height="10" rx="3" stroke="#555" strokeWidth="1.5" fill="none"/>
            <line x1="30" y1="78" x2="56" y2="78" stroke="#444" strokeWidth="1"/>
            <line x1="30" y1="86" x2="56" y2="86" stroke="#444" strokeWidth="1"/>
            <line x1="30" y1="94" x2="50" y2="94" stroke="#444" strokeWidth="1"/>
            {/* Center gear group */}
            <circle cx="120" cy="80" r="28" stroke="#555" strokeWidth="1.5" className="group-hover/svg:stroke-[#FF4C4C]/80 transition duration-500" fill="none"/>
            <circle cx="120" cy="80" r="12" stroke="#555" strokeWidth="1.5" fill="none"/>
            {/* Person icon */}
            <circle cx="120" cy="75" r="5" stroke="#666" strokeWidth="1.2" fill="none"/>
            <path d="M112 88 Q120 82 128 88" stroke="#666" strokeWidth="1.2" fill="none"/>
            {/* Connection lines */}
            <line x1="65" y1="87" x2="92" y2="80" stroke="#444" strokeWidth="1" strokeDasharray="4,3" className="group-hover/svg:stroke-zinc-500 transition duration-500" />
            <line x1="148" y1="80" x2="175" y2="65" stroke="#444" strokeWidth="1" strokeDasharray="4,3" className="group-hover/svg:stroke-zinc-500 transition duration-500" />
            <line x1="148" y1="85" x2="170" y2="120" stroke="#444" strokeWidth="1" strokeDasharray="4,3" className="group-hover/svg:stroke-zinc-500 transition duration-500" />
            {/* Right gears */}
            <circle cx="190" cy="55" r="18" stroke="#555" strokeWidth="1.5" fill="none"/>
            <circle cx="190" cy="55" r="8" stroke="#555" fill="none"/>
            <circle cx="195" cy="130" r="15" stroke="#555" strokeWidth="1.5" fill="none"/>
            <circle cx="195" cy="130" r="6" stroke="#555" fill="none"/>
            {/* Briefcase bottom left */}
            <rect x="40" y="140" width="40" height="30" rx="4" stroke="#555" strokeWidth="1.5" fill="none"/>
            <rect x="50" y="135" width="20" height="10" rx="2" stroke="#555" strokeWidth="1.5" fill="none"/>
            <line x1="60" y1="87" x2="60" y2="140" stroke="#444" strokeWidth="1" strokeDasharray="4,3"/>
          </svg>
        </div>
      </div>
    </section>
  );
}
