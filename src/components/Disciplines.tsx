import disc1 from '../assets/discipline_1.png';
import disc2 from '../assets/discipline_2.png';
import disc3 from '../assets/discipline_3.png';
import disc4 from '../assets/discipline_4.png';
import disc5 from '../assets/discipline_5.png';
import disc6 from '../assets/discipline_6.png';

const disciplines = [
  { name: 'Robo Race', img: disc1 },
  { name: 'Line Follower', img: disc2 },
  { name: 'RC Racing', img: disc3 },
  { name: 'FPV Drone Racing & Aeromodelling', img: disc4 },
  { name: 'Robo Hockey', img: disc5 },
  { name: 'Robo War', img: disc6 },
];

export default function Disciplines() {
  return (
    <section className="py-16 px-12 bg-black relative overflow-hidden border-b border-white/5 group/sec">
      {/* PCB circuit background decoration on the right */}
      <div className="absolute top-0 right-0 w-[40%] h-full opacity-20 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 400 600" fill="none" className="group-hover/sec:scale-102 transition-transform duration-1000" xmlns="http://www.w3.org/2000/svg">
          <circle cx="350" cy="100" r="4" fill="#FF4C4C" className="animate-pulse" />
          <circle cx="300" cy="200" r="3" fill="#4488ff" />
          <circle cx="380" cy="300" r="5" fill="#FF4C4C" />
          <circle cx="320" cy="400" r="3" fill="#4488ff" className="animate-pulse" />
          <line x1="350" y1="100" x2="300" y2="200" stroke="#333" strokeWidth="1"/>
          <line x1="300" y1="200" x2="380" y2="300" stroke="#333" strokeWidth="1"/>
          <line x1="380" y1="300" x2="320" y2="400" stroke="#333" strokeWidth="1"/>
          <line x1="200" y1="150" x2="350" y2="100" stroke="#333" strokeWidth="0.5"/>
          <line x1="250" y1="350" x2="380" y2="300" stroke="#333" strokeWidth="0.5"/>
        </svg>
      </div>

      <p className="text-[#FF4C4C] font-orbitron text-xs font-bold tracking-widest mb-2 relative z-10">SPORTS</p>
      <h2 className="font-orbitron text-white text-2xl font-bold tracking-wider mb-8 relative z-10">COMPETITION DISCIPLINES</h2>

      {/* Row 1: 4 cards */}
      <div className="grid grid-cols-4 gap-5 mb-5 relative z-10">
        {disciplines.slice(0, 4).map((d, i) => (
          <div key={i} className="rounded-xl overflow-hidden h-[200px] relative group cursor-pointer shadow-md hover:shadow-[0_0_20px_rgba(255,76,76,0.2)] transition-all duration-500">
            <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-95" />
            <div className="absolute bottom-3 left-4 right-4">
              <p className="text-white text-sm font-medium group-hover:text-[#FF4C4C] transition duration-300">{d.name}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2: 2 cards (left-aligned) */}
      <div className="grid grid-cols-4 gap-5 relative z-10">
        {disciplines.slice(4).map((d, i) => (
          <div key={i} className="rounded-xl overflow-hidden h-[200px] relative group cursor-pointer shadow-md hover:shadow-[0_0_20px_rgba(255,76,76,0.2)] transition-all duration-500">
            <img src={d.img} alt={d.name} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-95" />
            <div className="absolute bottom-3 left-4 right-4">
              <p className="text-white text-sm font-medium group-hover:text-[#FF4C4C] transition duration-300">{d.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
