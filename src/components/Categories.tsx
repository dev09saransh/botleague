const categories = [
  { name: 'MINI MAKERS', tagline: 'Where Creativity Meets Logic.', color: '#c8a530', icon: '🔧' },
  { name: 'JUNIOR INNOVATORS', tagline: 'Engineering & Strategy Fundamentals.', color: '#c8a530', icon: '💡' },
  { name: 'YOUNG ENGINEERS', tagline: 'Advanced Wireless & Autonomous Control.', color: '#c8a530', icon: '👷' },
  { name: 'ROBO MINDS', tagline: 'Elite Professional Sports & Robotics.', color: '#c8a530', icon: '🤖' },
];

export default function Categories() {
  return (
    <section className="py-16 px-12 bg-[#1A1919] border-b border-white/5">
      <h2 className="font-orbitron text-white text-2xl font-bold tracking-wider mb-8">CATEGORIES</h2>
      <div className="grid grid-cols-4 gap-5">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="border border-zinc-600 rounded-xl p-6 bg-[#222] hover:border-[#c8a530]/80 hover:shadow-[0_0_20px_rgba(200,165,48,0.15)] hover:-translate-y-1.5 transition-all duration-300 group cursor-pointer"
          >
            {/* Icon circle */}
            <div className="w-16 h-16 rounded-full border-2 border-[#c8a530] flex items-center justify-center mb-5 text-2xl bg-[#c8a530]/10 group-hover:bg-[#c8a530]/20 group-hover:scale-105 transition-all duration-300">
              <span>{cat.icon}</span>
            </div>
            <h3 className="font-orbitron text-white text-sm font-bold tracking-wider mb-2 leading-snug group-hover:text-[#c8a530] transition duration-300">
              {cat.name}
            </h3>
            <p className="text-zinc-400 text-sm mb-6 min-h-[40px]">{cat.tagline}</p>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-[#FF4C4C] text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all"
            >
              LEARN MORE <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
