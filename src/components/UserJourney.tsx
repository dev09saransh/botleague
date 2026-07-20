import { Wrench, Landmark, Users, UserPlus } from 'lucide-react';
import { useState } from 'react';

const steps = [
  { icon: Wrench, label: 'BUILD YOUR TEAM', description: 'Form a squad of robotics enthusiasts and start planning your bot design.' },
  { icon: Landmark, label: 'COMPETE ACROSS INDIA', description: 'Participate in regional qualifiers and test your bots in live arenas.' },
  { icon: Users, label: 'EARN NATIONAL RANKING & VALUE', description: 'Gain points with every victory and climb the public leaderboard.' },
  { icon: UserPlus, label: 'JOIN THE LEAGUE', description: 'Qualify for the national championship and step into professional leagues.' },
];

export default function UserJourney() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section id="programs" className="py-16 px-12 bg-black text-center border-b border-white/5">
      <p className="text-[#FF4C4C] font-orbitron text-xs font-bold tracking-widest mb-2">USER JOURNEY</p>
      <h2 className="font-orbitron text-white text-2xl font-bold tracking-wider mb-2">YOUR PATH TO THE LEAGUE</h2>
      <p className="text-zinc-400 text-sm mb-12">Click a step below to reveal more journey details</p>

      <div className="flex items-start justify-center gap-8 relative mb-8">
        {/* Connecting line */}
        <div className="absolute top-12 left-[18%] right-[18%] h-[2px] bg-blue-600/30" />
        <div
          className="absolute top-12 left-[18%] h-[2px] bg-blue-600 transition-all duration-500 ease-out"
          style={{
            width: activeStep !== null ? `${(activeStep / (steps.length - 1)) * 64}%` : '0%',
          }}
        />

        {steps.map((step, i) => {
          const Icon = step.icon;
          const isActive = activeStep === i;
          const isCompleted = activeStep !== null && i <= activeStep;

          return (
            <div
              key={i}
              onClick={() => setActiveStep(isActive ? null : i)}
              className="flex flex-col items-center w-48 relative z-10 cursor-pointer group"
            >
              <div
                className={`w-24 h-24 rounded-full border-2 bg-[#1A1919] flex items-center justify-center mb-3 transition-all duration-300 ${
                  isActive
                    ? 'border-[#FF4C4C] shadow-[0_0_20px_rgba(255,76,76,0.4)] scale-105'
                    : isCompleted
                    ? 'border-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.3)]'
                    : 'border-blue-600/40 group-hover:border-blue-600 group-hover:scale-102'
                }`}
              >
                <Icon
                  className={`w-10 h-10 transition-colors duration-300 ${
                    isActive ? 'text-[#FF4C4C]' : isCompleted ? 'text-blue-400' : 'text-zinc-400 group-hover:text-zinc-200'
                  }`}
                  strokeWidth={1.5}
                />
              </div>
              <div className={`w-[2px] h-4 mb-2 transition-colors duration-300 ${isCompleted ? 'bg-blue-600' : 'bg-zinc-700'}`} />
              <p className="text-[#FF4C4C] font-orbitron text-[10px] font-bold tracking-wider mb-1">STEP {i + 1}</p>
              <p className="text-white font-orbitron text-xs font-bold tracking-wider leading-snug group-hover:text-[#FF4C4C] transition duration-300">
                {step.label}
              </p>
            </div>
          );
        })}
      </div>

      {/* Description container */}
      <div className="h-16 max-w-xl mx-auto flex items-center justify-center">
        {activeStep !== null ? (
          <p className="text-zinc-300 text-sm animate-fade-in transition-all duration-300 italic">
            "{steps[activeStep].description}"
          </p>
        ) : (
          <p className="text-zinc-500 text-sm italic">Select any step icon above to view full details.</p>
        )}
      </div>
    </section>
  );
}
