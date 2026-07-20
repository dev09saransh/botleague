import heroImg from '../assets/hero.png';

export default function Hero() {
  return (
    <section className="relative w-full h-[520px] overflow-hidden group/hero">
      {/* Background image with subtle parallax/zoom effect on section hover */}
      <img
        src={heroImg}
        alt="Robot combat arena"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-10000 ease-out scale-100 group-hover/hero:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

      {/* Live banner */}
      <div className="absolute top-4 right-8 flex items-center gap-2 bg-black/75 border border-[#FF4C4C]/50 rounded-full px-4 py-1.5 text-xs shadow-[0_0_15px_rgba(255,76,76,0.15)] hover:border-[#FF4C4C] hover:shadow-[0_0_20px_rgba(255,76,76,0.3)] transition duration-300">
        <span className="w-2.5 h-2.5 bg-[#FF4C4C] rounded-full animate-ping absolute" />
        <span className="w-2.5 h-2.5 bg-[#FF4C4C] rounded-full relative" />
        <span className="text-white font-medium ml-1">LIVE : Episode 14 · Bengaluru Regionals</span>
        <span className="text-[#FF4C4C] font-bold ml-2 cursor-pointer hover:underline">WATCH LIVE</span>
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-12 max-w-[700px]">
        <h1 className="font-orbitron text-white text-5xl font-bold leading-tight tracking-wide select-none">
          INDIA'S ULTIMATE<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-400">ROBOTICS ARENA</span>
        </h1>
        <p className="text-white/80 text-base mt-4 leading-relaxed max-w-lg select-none">
          Build. Compete. Rank. The National Ecosystem for Robotics Arena
        </p>
        <div className="flex gap-4 mt-6">
          <button
            className="bg-[#FF4C4C] text-white font-bold text-sm px-6 py-2.5 rounded hover:bg-[#cc3c3c] hover:shadow-[0_0_20px_rgba(255,76,76,0.5)] active:scale-95 transition-all duration-300 cursor-pointer"
          >
            CREATE ACCOUNT
          </button>
          <button
            className="border border-white/40 text-white font-bold text-sm px-6 py-2.5 rounded hover:bg-white/10 hover:border-white/80 active:scale-95 transition-all duration-300 cursor-pointer"
          >
            EXPLORE EVENTS
          </button>
        </div>
      </div>
    </section>
  );
}
