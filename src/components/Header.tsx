import { useState } from 'react';

export default function Header() {
  const [activeTab, setActiveTab] = useState('Events');

  const navItems = ['Events', 'Programs', 'Community', 'Ranks'];

  const handleNavClick = (item: string) => {
    setActiveTab(item);
    // Smooth scroll to section
    const element = document.getElementById(item.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="flex items-center justify-between px-8 py-4 bg-[#1A1919] sticky top-0 z-50 border-b border-white/5 backdrop-blur-md bg-opacity-95">
      <div className="font-orbitron text-white text-xl font-bold tracking-wider flex items-center gap-1 cursor-pointer select-none hover:scale-105 transition-transform duration-300">
        <span className="text-[#FF4C4C] animate-spin [animation-duration:8s]">⚙</span>
        <span>B</span>
        <span className="text-[#FF4C4C] relative inline-block">O
          <span className="absolute -inset-1 rounded-full bg-[#FF4C4C]/20 blur-sm animate-pulse" />
        </span>
        <span>TLEAGUE</span>
        <span className="text-[#FF4C4C] animate-spin [animation-duration:8s] [animation-direction:reverse]">⚙</span>
      </div>
      <nav className="flex items-center gap-8">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => handleNavClick(item)}
            className={`text-sm font-medium pb-1 transition-all duration-300 relative cursor-pointer ${
              activeTab === item ? 'text-[#FF4C4C]' : 'text-white/80 hover:text-white'
            }`}
          >
            {item}
            {activeTab === item && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FF4C4C] rounded-full shadow-[0_0_8px_#FF4C4C]" />
            )}
          </button>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <button className="text-white text-sm font-medium border border-white/30 rounded-full px-5 py-1.5 hover:bg-white/10 hover:border-white/60 transition duration-300 cursor-pointer">
          LOGIN
        </button>
        <button className="bg-[#FF4C4C] text-white text-sm font-bold rounded-full px-5 py-1.5 hover:bg-[#cc3c3c] hover:shadow-[0_0_15px_rgba(255,76,76,0.4)] transition duration-300 cursor-pointer">
          REGISTER NOW
        </button>
      </div>
    </header>
  );
}
