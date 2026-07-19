import React, { useState, useEffect, useRef } from 'react';
import { 
  Wrench, Trophy, Users, Calendar, Fingerprint, TrendingUp, 
  Briefcase, Cpu, Lightbulb, Swords, Zap, Gavel, Medal, 
  Search, CheckCircle2, ChevronRight, Play, Compass, Flame,
  Check, Award
} from 'lucide-react';
import heroImg from './assets/hero.png';
import disc1 from './assets/discipline_1.png';
import disc2 from './assets/discipline_2.png';
import disc3 from './assets/discipline_3.png';
import disc4 from './assets/discipline_4.png';
import disc5 from './assets/discipline_5.png';
import disc6 from './assets/discipline_6.png';

/* Hook: scroll-triggered animations via IntersectionObserver */
function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* Animated counter hook */
function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const animate = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return { count, ref };
}

export default function App() {
  useScrollAnimation();

  // Animated counters for hero stats
  const teamsCounter = useCountUp(400, 2000);
  const prizesCounter = useCountUp(25, 1800);
  const citiesCounter = useCountUp(12, 1500);
  // Interactivity states
  const [activeTab, setActiveTab] = useState<'events' | 'programs' | 'community' | 'ranks'>('events');
  const [searchQuery, setSearchQuery] = useState('');
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  
  // Registration forms state
  const [judgeForm, setJudgeForm] = useState({ name: '', location: '', email: '' });
  const [volunteerForm, setVolunteerForm] = useState({ name: '', location: '', email: '' });
  const [memberForm, setMemberForm] = useState({ name: '', location: '', email: '' });
  
  const [judgeSubmitted, setJudgeSubmitted] = useState(false);
  const [volunteerSubmitted, setVolunteerSubmitted] = useState(false);
  const [memberSubmitted, setMemberSubmitted] = useState(false);

  // Modal for registering events
  const [registeringCity, setRegisteringCity] = useState<string | null>(null);
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerName, setRegisterName] = useState('');
  
  // Leaderboard data
  const leaderboardData = [
    { rank: '#01', name: 'Team Invictus', score: 508754, school: 'IIT Bombay', badge: 'gold' },
    { rank: '#02', name: 'Robo Slayers', score: 22000, school: 'BITS Pilani', badge: 'blue' },
    { rank: '#03', name: 'Ares Force', score: 19850, school: 'NIT Trichy', badge: 'blue' },
    { rank: '#04', name: 'Delta Force', score: 15400, school: 'DTU', badge: 'pink' },
    { rank: '#05', name: 'Metal Storm', score: 13900, school: 'COEP Pune', badge: 'pink' },
    { rank: '#06', name: 'Cyber Titans', score: 11250, school: 'IIT Delhi', badge: 'pink' },
    { rank: '#07', name: 'Spark Hackers', score: 10400, school: 'VIT Vellore', badge: 'pink' },
    { rank: '#08', name: 'Apex Predator', score: 9057, school: 'NIT Rourkela', badge: 'pink' },
  ];

  const filteredLeaderboard = leaderboardData.filter(player => 
    player.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    player.school.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handler for register submission
  const handleEventRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (registeringCity && registerEmail && registerName) {
      setRegisteredEvents(prev => [...prev, registeringCity]);
      setRegisteringCity(null);
      setRegisterEmail('');
      setRegisterName('');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-rose-600 selection:text-white noise-overlay moving-bg animate-bg-pan">
      
      {/* Top Banner (Notification Ticker) */}
      <div className="bg-gradient-to-r from-red-950 via-zinc-900 to-blue-950 border-b border-red-900/40 text-xs py-2 px-4 flex items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2 shrink-0">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="font-display font-bold tracking-wider text-red-500 uppercase">LIVE</span>
          <span className="text-zinc-400">|</span>
          <span className="text-zinc-300 font-medium">Episode 14 : Bengaluru Regionals ongoing at Kanteerava Stadium</span>
        </div>
        <div className="hidden md:flex items-center gap-4 text-zinc-400 text-[11px]">
          <span className="hover:text-red-400 transition cursor-pointer">Watch Stream ➔</span>
          <span className="hover:text-cyan-400 transition cursor-pointer">Live Bracket ➔</span>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40 transition-all duration-300 gradient-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-rose-600 to-cyan-500 rounded-lg blur opacity-45 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative h-10 w-10 bg-zinc-900 border border-zinc-700/60 rounded-lg flex items-center justify-center">
                <Swords className="h-5.5 w-5.5 text-rose-500 group-hover:rotate-12 transition duration-300" />
              </div>
            </div>
            <div>
              <span className="font-display font-black text-2xl tracking-tighter text-white">
                BOT<span className="text-rose-600">LEAGUE</span>
              </span>
              <p className="text-[9px] tracking-widest text-cyan-400 font-display font-semibold uppercase -mt-1.5">
                Robotics Arena India
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { id: 'events', label: 'Events' },
              { id: 'programs', label: 'Programs' },
              { id: 'community', label: 'Community' },
              { id: 'ranks', label: 'Ranks' }
            ].map(link => (
              <button 
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id as any);
                  const element = document.getElementById(link.id);
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className={`font-display text-sm font-bold tracking-wider uppercase transition-colors relative py-2 ${
                  activeTab === link.id ? 'text-rose-500' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-rose-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
                )}
              </button>
            ))}
          </nav>

          {/* Login CTAs */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:inline-flex text-xs font-display font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition duration-300">
              Sign In
            </button>
            <button className="px-5 py-2.5 rounded-full border border-zinc-700 hover:border-rose-600 font-display text-xs font-bold uppercase tracking-wider text-white hover:bg-rose-950/20 shadow-sm transition-all duration-300">
              Register Team
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-24 md:py-28 border-b border-zinc-900 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-950/15 via-zinc-950 to-zinc-950">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a15_1px,transparent_1px),linear-gradient(to_bottom,#27272a15_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        {/* Glowing Orbs */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-rose-600/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-cyan-600/5 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-950/30 border border-rose-900/40 rounded-full text-rose-400 text-xs font-display font-bold uppercase tracking-wider">
              <Flame className="h-3 w-3" /> India's Premier Robotics League
            </div>

            <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-white">
              INDIA'S ULTIMATE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-red-600 drop-shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                ROBOTICS ARENA
              </span>
            </h1>

            <p className="text-zinc-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
              Build your bot, compete on the national stage, climb the leaderboard, and claim victory in the most intense engineering collision ecosystem in India.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button 
                onClick={() => {
                  const element = document.getElementById('join');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-rose-600 to-red-700 text-white font-display font-bold text-sm uppercase tracking-wider hover:from-rose-500 hover:to-red-600 shadow-[0_4px_20px_rgba(220,38,38,0.3)] hover:shadow-[0_4px_25px_rgba(220,38,38,0.5)] transform hover:-translate-y-0.5 transition-all duration-300"
              >
                Create Account
              </button>
              <button 
                onClick={() => {
                  const element = document.getElementById('events');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-zinc-700 hover:border-zinc-500 bg-zinc-900/60 hover:bg-zinc-800/80 text-white font-display font-bold text-sm uppercase tracking-wider transition-all duration-300"
              >
                Explore Events
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-zinc-800/60 max-w-md mx-auto lg:mx-0">
              <div ref={teamsCounter.ref} className="group cursor-default">
                <p className="text-3xl font-display font-black text-white group-hover:text-rose-400 transition-colors duration-300">{teamsCounter.count}+</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold font-display mt-1">Teams</p>
              </div>
              <div ref={prizesCounter.ref} className="group cursor-default">
                <p className="text-3xl font-display font-black text-rose-500 group-hover:text-rose-400 transition-colors duration-300">₹{prizesCounter.count}L+</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold font-display mt-1">Prizes</p>
              </div>
              <div ref={citiesCounter.ref} className="group cursor-default">
                <p className="text-3xl font-display font-black text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300">{citiesCounter.count}+</p>
                <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-semibold font-display mt-1">Cities</p>
              </div>
            </div>
          </div>

          {/* Hero Image Graphic */}
          <div className="lg:col-span-6 relative flex justify-center animate-float">
            <div className="relative w-full max-w-md lg:max-w-none group animate-glow-pulse rounded-2xl">
              {/* Outer Glowing Border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-rose-600 to-cyan-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-40 transition duration-1000"></div>
              
              <div className="relative bg-zinc-900/40 border border-zinc-800 rounded-2xl p-3 overflow-hidden shadow-2xl backdrop-blur-sm">
                <img 
                  src={heroImg} 
                  alt="Futuristic combat robots clashing in arena" 
                  className="w-full h-auto rounded-xl object-cover aspect-video sm:aspect-auto lg:h-[350px] transform hover:scale-[1.02] transition duration-500"
                />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-zinc-950/80 backdrop-blur-md border border-zinc-800/80 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-cyan-400 font-display font-bold uppercase tracking-wider">UPCOMING FIGHT</p>
                    <p className="text-sm font-display font-black text-white tracking-wide">ARES vs TYPHON</p>
                  </div>
                  <div className="flex h-10 w-10 rounded-full bg-rose-600 hover:bg-rose-500 items-center justify-center cursor-pointer transition">
                    <Play className="h-4.5 w-4.5 fill-white text-white translate-x-0.5" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Competitions & Events Section */}
      <section id="events" className="py-20 md:py-24 max-w-7xl mx-auto px-4 md:px-8 border-b border-zinc-900">
        <div className="animate-on-scroll space-y-2 mb-12 text-center md:text-left">
          <p className="text-xs font-display font-bold uppercase tracking-widest text-rose-500">THE STAGE IS SET</p>
          <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight shimmer-text">COMPETITIONS & EVENTS</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-600 to-rose-400 mx-auto md:mx-0 mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 stagger-children">
          
          {/* COLUMN 1: LIVE NOW */}
          <div className="animate-on-scroll lg:col-span-4 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 flex flex-col relative overflow-hidden group glow-card hover:shadow-[0_0_30px_rgba(239,68,68,0.08)] transition-shadow duration-500">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-600/5 rounded-full blur-2xl"></div>
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-display font-bold tracking-widest text-zinc-500 uppercase">Live Now</span>
              <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-950/80 border border-red-500/40 text-[10px] font-display font-bold text-red-400 uppercase tracking-wider animate-pulse">
                <span className="h-1.5 w-1.5 rounded-full bg-red-500 inline-block"></span>
                Ongoing
              </span>
            </div>

            <div className="mb-4">
              <h3 className="text-xl font-display font-black text-white">Bengaluru Regionals</h3>
              <p className="text-xs text-zinc-500 mt-1">Venue: Kanteerava Indoor Stadium</p>
            </div>

            {/* Interactive Tournament Bracket Visualization */}
            <div className="flex-grow flex flex-col justify-center gap-4 py-4 relative">
              <div className="space-y-4">
                
                {/* Round of 4 */}
                <div className="flex items-center justify-between text-xs">
                  <div className="w-28 p-2 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-between font-mono">
                    <span className="text-zinc-300 truncate">Vortex Bot</span>
                    <span className="text-rose-500 font-bold">2</span>
                  </div>
                  <div className="flex-grow h-[1px] bg-red-900/50 relative">
                    <div className="absolute top-1/2 right-0 w-1.5 h-1.5 rounded-full bg-red-500 -translate-y-1/2"></div>
                  </div>
                  <div className="w-28 p-2 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-between font-mono">
                    <span className="text-zinc-300 truncate">Titan X</span>
                    <span className="text-zinc-600">0</span>
                  </div>
                </div>

                {/* Connection Line */}
                <div className="w-[1px] h-6 bg-red-900/40 mx-auto"></div>

                {/* Finals Node */}
                <div className="w-36 p-3 bg-gradient-to-r from-red-950/80 to-zinc-900 border border-red-900/60 rounded-xl mx-auto text-center relative shadow-[0_0_15px_rgba(239,68,68,0.05)]">
                  <p className="text-[9px] font-display font-bold uppercase tracking-wider text-rose-400">FINALS MATCH</p>
                  <p className="font-display font-extrabold text-white text-xs truncate mt-1">Vortex vs Blitzkrieg</p>
                  <span className="absolute -top-1.5 left-1/2 transform -translate-x-1/2 text-[8px] font-mono font-bold bg-rose-600 px-1.5 rounded text-white uppercase">UP NEXT</span>
                </div>

                <div className="w-[1px] h-6 bg-red-900/40 mx-auto"></div>

                {/* Round of 4 Lower */}
                <div className="flex items-center justify-between text-xs">
                  <div className="w-28 p-2 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-between font-mono">
                    <span className="text-zinc-300 truncate">Blitzkrieg</span>
                    <span className="text-rose-500 font-bold">2</span>
                  </div>
                  <div className="flex-grow h-[1px] bg-red-900/50 relative">
                    <div className="absolute top-1/2 right-0 w-1.5 h-1.5 rounded-full bg-red-500 -translate-y-1/2"></div>
                  </div>
                  <div className="w-28 p-2 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-between font-mono">
                    <span className="text-zinc-300 truncate">Iron Hydra</span>
                    <span className="text-zinc-600">1</span>
                  </div>
                </div>

              </div>
            </div>

            <button className="w-full mt-6 py-2.5 rounded-lg border border-red-900/40 hover:border-red-600 bg-red-950/10 text-rose-400 hover:text-white font-display text-xs font-bold uppercase tracking-wider transition duration-300">
              Watch Livestream
            </button>
          </div>

          {/* COLUMN 2: UPCOMING EVENTS */}
          <div className="lg:col-span-5 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-600/5 rounded-full blur-2xl"></div>
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-display font-bold tracking-widest text-zinc-500 uppercase">Upcoming Tournaments</span>
              <span className="text-xs text-cyan-400 font-mono font-medium">Season 2026</span>
            </div>

            <div className="space-y-4 flex-grow justify-center flex flex-col">
              
              {/* Card 1: Mumbai */}
              <div className="p-4 bg-zinc-900/80 border border-zinc-800 rounded-xl hover:border-zinc-700/80 transition-all duration-300 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-300 font-bold uppercase">11/11/25</span>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase">● BKC Mumbai</span>
                  </div>
                  <h4 className="font-display font-black text-white text-base">Event in Mumbai</h4>
                  <p className="text-xs text-zinc-500 max-w-[240px] truncate">Mini Makers & Junior Division</p>
                </div>
                {registeredEvents.includes('Mumbai') ? (
                  <button className="px-4 py-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 text-xs font-bold font-display uppercase tracking-wider flex items-center gap-1 cursor-default">
                    <Check className="h-3.5 w-3.5" /> Done
                  </button>
                ) : (
                  <button 
                    onClick={() => setRegisteringCity('Mumbai')}
                    className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold font-display uppercase tracking-wider shadow-md hover:shadow-rose-900/40 transition duration-300"
                  >
                    Register
                  </button>
                )}
              </div>

              {/* Card 2: Delhi */}
              <div className="p-4 bg-zinc-900/80 border border-zinc-800 rounded-xl hover:border-zinc-700/80 transition-all duration-300 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-zinc-800 text-[10px] font-mono text-zinc-300 font-bold uppercase">12/12/25</span>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase">● Pragati Maidan</span>
                  </div>
                  <h4 className="font-display font-black text-white text-base">Event in Delhi</h4>
                  <p className="text-xs text-zinc-500 max-w-[240px] truncate">Young Engineers & Elite Division</p>
                </div>
                {registeredEvents.includes('Delhi') ? (
                  <button className="px-4 py-2 rounded-lg bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 text-xs font-bold font-display uppercase tracking-wider flex items-center gap-1 cursor-default">
                    <Check className="h-3.5 w-3.5" /> Done
                  </button>
                ) : (
                  <button 
                    onClick={() => setRegisteringCity('Delhi')}
                    className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold font-display uppercase tracking-wider shadow-md hover:shadow-rose-900/40 transition duration-300"
                  >
                    Register
                  </button>
                )}
              </div>

            </div>

            <button className="w-full mt-6 py-2.5 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white font-display text-xs font-bold uppercase tracking-wider transition duration-300">
              View Calendar
            </button>
          </div>

          {/* COLUMN 3: PAST RESULTS */}
          <div className="lg:col-span-3 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-zinc-600/5 rounded-full blur-2xl"></div>
            
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs font-display font-bold tracking-widest text-zinc-500 uppercase">Past Results</span>
              <span className="text-xs text-zinc-400 font-mono">Completed</span>
            </div>

            <div className="space-y-4 flex-grow justify-center flex flex-col">
              
              {/* Match 1 */}
              <div className="p-3 bg-zinc-900/50 border border-zinc-800/60 rounded-xl text-center space-y-1">
                <p className="text-[10px] text-zinc-500 font-display font-bold uppercase tracking-wider">Pune Showdown</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs font-display font-bold text-white">Titan X</span>
                  <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 font-mono text-[10px] font-bold">3 - 2</span>
                  <span className="text-xs text-zinc-500">Iron Hydra</span>
                </div>
              </div>

              {/* Match 2 */}
              <div className="p-3 bg-zinc-900/50 border border-zinc-800/60 rounded-xl text-center space-y-1">
                <p className="text-[10px] text-zinc-500 font-display font-bold uppercase tracking-wider">Kolkata Arena</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs text-zinc-500">Vortex Bot</span>
                  <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-400 font-mono text-[10px]">1 - 3</span>
                  <span className="text-xs font-display font-bold text-white">Blitzkrieg</span>
                </div>
              </div>

              {/* Match 3 */}
              <div className="p-3 bg-zinc-900/50 border border-zinc-800/60 rounded-xl text-center space-y-1">
                <p className="text-[10px] text-zinc-500 font-display font-bold uppercase tracking-wider">Chennai Cup</p>
                <div className="flex items-center justify-center gap-2">
                  <span className="text-xs font-display font-bold text-white">Delta Force</span>
                  <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-400 font-mono text-[10px] font-bold">3 - 0</span>
                  <span className="text-xs text-zinc-500">Razor Cut</span>
                </div>
              </div>

            </div>

            <button className="w-full mt-6 py-2.5 rounded-lg border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white font-display text-xs font-bold uppercase tracking-wider transition duration-300">
              View History
            </button>
          </div>

        </div>
      </section>

      {/* User Journey Timeline Section */}
      <section className="py-20 md:py-24 bg-zinc-950 border-b border-zinc-900 relative overflow-hidden">
        {/* Subtle animated bg orbs */}
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-rose-600/3 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-600/3 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1.5s'}}></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          <div className="animate-on-scroll space-y-2 mb-16 text-center">
            <p className="text-xs font-display font-bold uppercase tracking-widest text-rose-500">USER JOURNEY</p>
            <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight shimmer-text">YOUR PATH TO THE LEAGUE</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-rose-600 to-rose-400 mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="relative">
            {/* Horizontal Timeline Line with gradient */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-rose-600/40 to-transparent -translate-y-1/2 hidden md:block"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              
              {/* Step 1 */}
              <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800/60 p-6 rounded-2xl text-center space-y-4 hover:border-rose-500/30 transition duration-300 group">
                <div className="mx-auto h-12 w-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:bg-rose-950/20 group-hover:border-rose-600/40 transition duration-300">
                  <Wrench className="h-5 w-5 text-rose-500" />
                </div>
                <div>
                  <span className="text-[10px] font-display font-bold text-rose-500 uppercase tracking-widest">STEP 01</span>
                  <h4 className="font-display font-black text-base text-white mt-1">BUILD YOUR TEAM</h4>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">Assemble mechanical engineers, programmers, and drivers to create your robot athlete.</p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800/60 p-6 rounded-2xl text-center space-y-4 hover:border-cyan-500/30 transition duration-300 group">
                <div className="mx-auto h-12 w-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:bg-cyan-950/20 group-hover:border-cyan-600/40 transition duration-300">
                  <Compass className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <span className="text-[10px] font-display font-bold text-cyan-400 uppercase tracking-widest">STEP 02</span>
                  <h4 className="font-display font-black text-base text-white mt-1">COMPETE ACROSS INDIA</h4>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">Participate in verified city qualifiers, regional bracket stages, and local arena matches.</p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800/60 p-6 rounded-2xl text-center space-y-4 hover:border-rose-500/30 transition duration-300 group">
                <div className="mx-auto h-12 w-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:bg-rose-950/20 group-hover:border-rose-600/40 transition duration-300">
                  <Trophy className="h-5 w-5 text-rose-500" />
                </div>
                <div>
                  <span className="text-[10px] font-display font-bold text-rose-500 uppercase tracking-widest">STEP 03</span>
                  <h4 className="font-display font-black text-base text-white mt-1">EARN NATIONAL RANKING</h4>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">Score ranking points based on performance and benchmark your team on the national leaderboard.</p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800/60 p-6 rounded-2xl text-center space-y-4 hover:border-cyan-500/30 transition duration-300 group">
                <div className="mx-auto h-12 w-12 rounded-xl bg-zinc-950 border border-zinc-800 flex items-center justify-center group-hover:bg-cyan-950/20 group-hover:border-cyan-600/40 transition duration-300">
                  <Users className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <span className="text-[10px] font-display font-bold text-cyan-400 uppercase tracking-widest">STEP 04</span>
                  <h4 className="font-display font-black text-base text-white mt-1">JOIN THE LEAGUE</h4>
                  <p className="text-xs text-zinc-400 mt-2 leading-relaxed">Qualify for elite status, secure sponsors, and compete in the nationally-broadcasted league series.</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* What is Botleague - Ecosystem Section */}
      <section id="programs" className="py-20 md:py-24 max-w-7xl mx-auto px-4 md:px-8 border-b border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Features */}
          <div className="lg:col-span-7 space-y-8">
            <div className="animate-on-scroll space-y-2">
              <p className="text-xs font-display font-bold uppercase tracking-widest text-rose-500">WHAT IS BOTLEAGUE?</p>
              <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight shimmer-text">THE ECOSYSTEM FOR ROBOTIC EXCELLENCE</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-rose-600 to-rose-400 mt-3 rounded-full"></div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 stagger-children">
              
              {/* Feature 1 */}
              <div className="flex gap-4 group">
                <div className="shrink-0 h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-rose-500 group-hover:border-rose-500/50 transition">
                  <Calendar className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm uppercase text-white">Structured Events</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">From one-off hackathons to a structured year-round competitive league season.</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4 group">
                <div className="shrink-0 h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/50 transition">
                  <Fingerprint className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm uppercase text-white">Digital Identity</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">Your professional robotics portfolio, tracked, verified, and shared with colleges and companies.</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex gap-4 group">
                <div className="shrink-0 h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-rose-500 group-hover:border-rose-500/50 transition">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm uppercase text-white">National Ranking</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">Benchmark your engineering and strategy skills against the finest minds across India.</p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex gap-4 group">
                <div className="shrink-0 h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/50 transition">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm uppercase text-white">Career Pathway</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">Convert arena championships directly into placement interviews and internship opportunities.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: High-tech Diagram SVG */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm aspect-square bg-gradient-to-br from-zinc-900/50 to-zinc-950 border border-zinc-800 rounded-3xl p-8 flex items-center justify-center shadow-xl overflow-hidden group">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-rose-950/20 to-transparent opacity-50"></div>
              
              {/* Spinning High Tech Gear Graphic */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center space-y-6">
                <div className="relative flex items-center justify-center">
                  <div className="absolute h-40 w-40 rounded-full border border-dashed border-rose-900/40 animate-[spin_40s_linear_infinite]"></div>
                  <div className="absolute h-32 w-32 rounded-full border border-rose-600/30 animate-[spin_20s_linear_infinite_reverse]"></div>
                  <div className="absolute h-24 w-24 rounded-full border border-cyan-400/20 animate-pulse"></div>
                  <div className="h-16 w-16 bg-zinc-900 border border-zinc-700/80 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition duration-500">
                    <Cpu className="h-8 w-8 text-rose-500 animate-pulse" />
                  </div>
                </div>
                <div>
                  <h4 className="font-display font-black text-lg text-white">BOTLEAGUE CORE</h4>
                  <p className="text-[11px] text-zinc-500 tracking-wider uppercase font-semibold font-display mt-1">THE SYSTEM ARCHITECTURE</p>
                </div>
                <p className="text-xs text-zinc-400 max-w-[240px]">An end-to-end framework integrating collegiate sport with enterprise recruitment and engineering education.</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 md:py-24 bg-zinc-950 border-b border-zinc-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a08_1px,transparent_1px),linear-gradient(to_bottom,#27272a08_1px,transparent_1px)] bg-[size:6rem_6rem]"></div>
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          <div className="animate-on-scroll space-y-2 mb-16 text-center">
            <p className="text-xs font-display font-bold uppercase tracking-widest text-rose-500">CATEGORIES</p>
            <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight shimmer-text">FIND YOUR COMPETITION DIVISION</h2>
            <div className="w-16 h-1 bg-gradient-to-r from-rose-600 to-rose-400 mx-auto mt-3 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 stagger-children">
            
            {/* Mini Makers (Highlighted Category) */}
            <div className="bg-zinc-900/40 border-2 border-yellow-500/80 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between shadow-[0_0_20px_rgba(234,179,8,0.1)] group hover:-translate-y-1 transition duration-300">
              <div className="absolute top-0 right-0 px-2 py-0.5 bg-yellow-500 text-zinc-950 font-display font-extrabold text-[8px] tracking-widest uppercase">
                RECOMMENDED
              </div>
              <div className="space-y-4">
                <div className="h-10 w-10 bg-yellow-500/10 border border-yellow-500/30 rounded-lg flex items-center justify-center font-display font-black text-yellow-500">
                  m
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-black text-lg text-white">MINI MAKERS</h3>
                  <p className="text-xs text-zinc-400 font-medium">Where Creativity Meets Logic</p>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">Ideal for younger students and beginners starting with visual programming, basic motors, and sensor logic blocks.</p>
              </div>
              <div className="pt-6 mt-4 border-t border-zinc-800">
                <button className="flex items-center gap-1 text-xs font-display font-bold uppercase tracking-wider text-yellow-500 hover:text-yellow-400 group/btn transition">
                  Learn More <ChevronRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Junior Innovators */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition duration-300">
              <div className="space-y-4">
                <div className="h-10 w-10 bg-zinc-800 border border-zinc-700/60 rounded-lg flex items-center justify-center text-cyan-400">
                  <Lightbulb className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-black text-lg text-white">JUNIOR INNOVATORS</h3>
                  <p className="text-xs text-zinc-400 font-medium">Engineering & Strategy</p>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">Focuses on structural integrity, basic CAD, wired & wireless hardware systems, and autonomous line following challenge rules.</p>
              </div>
              <div className="pt-6 mt-4 border-t border-zinc-800">
                <button className="flex items-center gap-1 text-xs font-display font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 group/btn transition">
                  Learn More <ChevronRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Young Engineers */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition duration-300">
              <div className="space-y-4">
                <div className="h-10 w-10 bg-zinc-800 border border-zinc-700/60 rounded-lg flex items-center justify-center text-rose-500">
                  <Wrench className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-black text-lg text-white">YOUNG ENGINEERS</h3>
                  <p className="text-xs text-zinc-400 font-medium">Advanced Control Systems</p>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">Competitors design advanced custom wireless systems, pneumatics, multi-link gear systems, and tactical combat mechanisms.</p>
              </div>
              <div className="pt-6 mt-4 border-t border-zinc-800">
                <button className="flex items-center gap-1 text-xs font-display font-bold uppercase tracking-wider text-rose-500 hover:text-rose-400 group/btn transition">
                  Learn More <ChevronRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Robo Minds */}
            <div className="bg-zinc-900/40 border border-zinc-800/80 hover:border-zinc-700/80 rounded-2xl p-6 flex flex-col justify-between hover:-translate-y-1 transition duration-300">
              <div className="space-y-4">
                <div className="h-10 w-10 bg-zinc-800 border border-zinc-700/60 rounded-lg flex items-center justify-center text-emerald-400">
                  <Trophy className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-black text-lg text-white">ROBO MINDS</h3>
                  <p className="text-xs text-zinc-400 font-medium">Elite Pro Sports & AI</p>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">The pinnacle class. Heavy combat robots, high-speed drones, computer vision, autonomous navigation, and fully AI-driven combat bots.</p>
              </div>
              <div className="pt-6 mt-4 border-t border-zinc-800">
                <button className="flex items-center gap-1 text-xs font-display font-bold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 group/btn transition">
                  Learn More <ChevronRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Sports / Competition Disciplines Section */}
      <section className="py-20 md:py-24 max-w-7xl mx-auto px-4 md:px-8 border-b border-zinc-900">
        <div className="animate-on-scroll space-y-2 mb-16 text-center">
          <p className="text-xs font-display font-bold uppercase tracking-widest text-rose-500">SPORTS</p>
          <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight shimmer-text">COMPETITION DISCIPLINES</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-600 to-rose-400 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          
          {[
            { id: 1, title: 'Robo Race', desc: 'Custom RC race cars navigating obstacle courses, ramps, and sand bridges in a race against the clock.', highlighted: true, img: disc1 },
            { id: 2, title: 'Line Follower', desc: 'Autonomous high-speed robots scanning and tracking micro line matrices and grid paths with speed and precision.', img: disc2 },
            { id: 3, title: 'RC Racing', desc: 'Professional level radio-controlled high-octane racing on technical tracks featuring drift zones and tight turns.', img: disc3 },
            { id: 4, title: 'FPV Drone Racing & Aeromodelling', desc: 'Pilots fly custom quadcopters at speeds over 80km/h through 3D ring gates using first-person view goggles.', img: disc4 },
            { id: 5, title: 'Robo Hockey', desc: 'Two-on-two teams clash on a miniaturized ice/poly rink aiming to score goals with tactical defensive maneuvers.', img: disc5 },
            { id: 6, title: 'Robo War', desc: 'Heavyweight metal robots collision. Armed with spinners, axes, and flippers inside a fully-contained bulletproof arena.', img: disc6 }
          ].map(sport => (
            <div 
              key={sport.id}
              className={`bg-zinc-900/80 backdrop-blur-md border rounded-2xl p-6 relative overflow-hidden group hover:-translate-y-1 transition duration-300 ${
                sport.highlighted ? 'border-yellow-500/60 shadow-[0_0_20px_rgba(234,179,8,0.05)]' : 'border-zinc-800 hover:border-zinc-700'
              }`}
              style={{ backgroundImage: `linear-gradient(rgba(24, 24, 27, 0.85), rgba(9, 9, 11, 0.95)), url(${sport.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-mono text-zinc-500 font-bold uppercase">DISCIPLINE #0{sport.id}</span>
                {sport.highlighted && (
                  <span className="px-2 py-0.5 rounded bg-yellow-500/10 border border-yellow-500/40 text-yellow-500 font-display font-extrabold text-[8px] tracking-wider uppercase">
                    HOVERED STATE
                  </span>
                )}
              </div>
              <h4 className="font-display font-black text-xl text-white mb-2">{sport.title}</h4>
              <p className="text-xs text-zinc-400 leading-relaxed mb-6">{sport.desc}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-zinc-850">
                <span className="text-[10px] text-rose-500 font-display font-bold uppercase tracking-wider">Registration Open</span>
                <span className="text-xs text-zinc-400 group-hover:text-white transition flex items-center gap-1 cursor-pointer">
                  Rulebook ➔
                </span>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Leaderboard & Why Register Section */}
      <section id="ranks" className="py-20 md:py-24 max-w-7xl mx-auto px-4 md:px-8 border-b border-zinc-900">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Why Register */}
          <div className="animate-on-scroll lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-display font-bold uppercase tracking-widest text-rose-500">WHY REGISTER?</p>
              <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight shimmer-text">THE LEAGUE ADVANTAGE</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-rose-600 to-rose-400 mt-3 rounded-full"></div>
            </div>

            <div className="space-y-6 pt-4">
              
              {/* Advantage 1 */}
              <div className="flex gap-4 group">
                <div className="shrink-0 h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-rose-500 group-hover:border-rose-500/50 transition">
                  <Medal className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm uppercase text-white">National Recognition</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">Benchmark your engineering and tournament skills on India’s official, public robotics leaderboard.</p>
                </div>
              </div>

              {/* Advantage 2 */}
              <div className="flex gap-4 group">
                <div className="shrink-0 h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/50 transition">
                  <Gavel className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm uppercase text-white">Fair Judging</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">Compete with maximum confidence under standardized, expert-led scoring and evaluation rules.</p>
                </div>
              </div>

              {/* Advantage 3 */}
              <div className="flex gap-4 group">
                <div className="shrink-0 h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-rose-500 group-hover:border-rose-500/50 transition">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm uppercase text-white">Career Opportunities</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">Bridge the gap between competitive arena victories and placements in top-tier robotics firms.</p>
                </div>
              </div>

              {/* Advantage 4 */}
              <div className="flex gap-4 group">
                <div className="shrink-0 h-10 w-10 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center justify-center text-cyan-400 group-hover:border-cyan-500/50 transition">
                  <Zap className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-display font-bold text-sm uppercase text-white">High-Energy Ecosystem</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">Join a vibrant nationwide community of elite student innovators, sponsors, and robotics athletes.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Leaderboard Widget */}
          <div className="lg:col-span-7 bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 rounded-3xl p-6 flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-600/5 rounded-full blur-3xl"></div>
            
            {/* Leaderboard Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-display font-black text-xl text-white">LEADERBOARD</h3>
                <p className="text-[10px] text-zinc-500 tracking-wider uppercase font-semibold font-display">Live Standings Season 2026</p>
              </div>
              
              {/* Search Widget */}
              <div className="relative w-full sm:w-60">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-zinc-500" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search team or institute..."
                  className="w-full pl-9 pr-4 py-2 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                />
              </div>
            </div>

            {/* Ladder Container */}
            <div className="space-y-2.5 overflow-y-auto max-h-[420px] pr-1.5 scrollbar-thin scrollbar-thumb-zinc-800">
              
              {filteredLeaderboard.length === 0 ? (
                <div className="text-center py-12 text-zinc-500 text-sm">
                  No teams found matching search query.
                </div>
              ) : (
                filteredLeaderboard.map((player) => (
                  <div 
                    key={player.rank}
                    className={`p-3 border rounded-xl flex items-center justify-between gap-4 transition-all duration-300 ${
                      player.rank === '#01' 
                        ? 'bg-gradient-to-r from-yellow-950/20 via-zinc-900/50 to-zinc-900/30 border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.05)]' 
                        : 'bg-zinc-950/40 border-zinc-850 hover:border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {/* Rank Icon Shield */}
                      <div className={`h-8 w-8 rounded-lg flex items-center justify-center font-display font-black text-xs ${
                        player.badge === 'gold' 
                          ? 'bg-yellow-500/15 border border-yellow-500/40 text-yellow-500' 
                          : player.badge === 'blue'
                          ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-400'
                          : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                      }`}>
                        {player.rank === '#01' ? <Award className="h-4.5 w-4.5" /> : player.rank}
                      </div>

                      <div>
                        <h4 className="font-display font-bold text-sm text-white flex items-center gap-1.5">
                          {player.name}
                          {player.rank === '#01' && (
                            <span className="px-1.5 py-0.5 rounded bg-yellow-500 text-[8px] font-black text-zinc-950 uppercase tracking-widest font-display">CHAMP</span>
                          )}
                        </h4>
                        <p className="text-[10px] text-zinc-500">{player.school}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-mono text-xs font-bold text-white tracking-wide">{player.score.toLocaleString()}</p>
                      <p className="text-[9px] text-zinc-500 uppercase tracking-wider font-semibold font-display">Points</p>
                    </div>
                  </div>
                ))
              )}

            </div>
          </div>

        </div>
      </section>

      {/* Join The Ecosystem - Register Forms Section */}
      <section id="community" className="py-20 md:py-24 max-w-7xl mx-auto px-4 md:px-8 border-b border-zinc-900">
        <div className="animate-on-scroll space-y-2 mb-16 text-center">
          <p className="text-xs font-display font-bold uppercase tracking-widest text-rose-500">GET INVOLVED</p>
          <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight shimmer-text">JOIN THE ECOSYSTEM</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-600 to-rose-400 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 stagger-children">
          
          {/* Card 1: Become a Judge */}
          <div id="join" className="animate-on-scroll bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group glow-card hover:shadow-[0_0_30px_rgba(239,68,68,0.06)] transition-shadow duration-500">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-lg text-white uppercase tracking-wide">Become a Judge</h3>
                <Gavel className="h-5 w-5 text-rose-500" />
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">Apply to oversee match rulings, verify safety criteria, and enforce scoring parameters at regional events.</p>
              
              {judgeSubmitted ? (
                <div className="p-4 bg-emerald-950/25 border border-emerald-500/30 rounded-xl text-center space-y-2 mt-4">
                  <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
                  <h4 className="font-display font-bold text-xs uppercase text-white">Application Received</h4>
                  <p className="text-[10px] text-zinc-400">Our coordinator will review your credentials and contact you within 48 hours.</p>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => { e.preventDefault(); if (judgeForm.name && judgeForm.location && judgeForm.email) setJudgeSubmitted(true); }}
                  className="space-y-3 pt-2"
                >
                  <input 
                    type="text" 
                    required
                    placeholder="Full Name" 
                    value={judgeForm.name}
                    onChange={(e) => setJudgeForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <input 
                    type="text" 
                    required
                    placeholder="Location / Affiliation" 
                    value={judgeForm.location}
                    onChange={(e) => setJudgeForm(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <input 
                    type="email" 
                    required
                    placeholder="Email Address" 
                    value={judgeForm.email}
                    onChange={(e) => setJudgeForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <button type="submit" className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs uppercase tracking-wider rounded-lg transition duration-300 mt-2">
                    Submit Application
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Card 2: Volunteer */}
          <div className="animate-on-scroll bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group glow-card hover:shadow-[0_0_30px_rgba(6,182,212,0.06)] transition-shadow duration-500">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-lg text-white uppercase tracking-wide">Volunteer</h3>
                <Wrench className="h-5 w-5 text-cyan-400" />
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">Participate behind the scenes in arena setup, safety coordination, livestream production, and event support.</p>
              
              {volunteerSubmitted ? (
                <div className="p-4 bg-emerald-950/25 border border-emerald-500/30 rounded-xl text-center space-y-2 mt-4">
                  <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
                  <h4 className="font-display font-bold text-xs uppercase text-white">Signed Up Successfully</h4>
                  <p className="text-[10px] text-zinc-400">Thanks for joining! We have sent a confirmation email containing onboarding information.</p>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => { e.preventDefault(); if (volunteerForm.name && volunteerForm.location && volunteerForm.email) setVolunteerSubmitted(true); }}
                  className="space-y-3 pt-2"
                >
                  <input 
                    type="text" 
                    required
                    placeholder="Full Name" 
                    value={volunteerForm.name}
                    onChange={(e) => setVolunteerForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <input 
                    type="text" 
                    required
                    placeholder="Location" 
                    value={volunteerForm.location}
                    onChange={(e) => setVolunteerForm(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <input 
                    type="email" 
                    required
                    placeholder="Email Address" 
                    value={volunteerForm.email}
                    onChange={(e) => setVolunteerForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <button type="submit" className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs uppercase tracking-wider rounded-lg transition duration-300 mt-2">
                    Register to Volunteer
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Card 3: Community Member */}
          <div className="animate-on-scroll bg-zinc-900/80 backdrop-blur-md border border-zinc-800/80 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden group glow-card hover:shadow-[0_0_30px_rgba(239,68,68,0.06)] transition-shadow duration-500">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-black text-lg text-white uppercase tracking-wide">Community Member</h3>
                <Users className="h-5 w-5 text-rose-500" />
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">Join our forum to interact with teams, access detailed rulebooks, participate in online polls, and get tickets early.</p>
              
              {memberSubmitted ? (
                <div className="p-4 bg-emerald-950/25 border border-emerald-500/30 rounded-xl text-center space-y-2 mt-4">
                  <CheckCircle2 className="h-8 w-8 text-emerald-500 mx-auto" />
                  <h4 className="font-display font-bold text-xs uppercase text-white">Welcome Aboard</h4>
                  <p className="text-[10px] text-zinc-400">Join our Discord server using the links below to connect with teams instantly.</p>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => { e.preventDefault(); if (memberForm.name && memberForm.location && memberForm.email) setMemberSubmitted(true); }}
                  className="space-y-3 pt-2"
                >
                  <input 
                    type="text" 
                    required
                    placeholder="Full Name" 
                    value={memberForm.name}
                    onChange={(e) => setMemberForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <input 
                    type="text" 
                    required
                    placeholder="City / State" 
                    value={memberForm.location}
                    onChange={(e) => setMemberForm(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <input 
                    type="email" 
                    required
                    placeholder="Email Address" 
                    value={memberForm.email}
                    onChange={(e) => setMemberForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-3 py-2 bg-zinc-950 border border-zinc-850 rounded-lg text-xs placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                  />
                  <button type="submit" className="w-full py-2.5 bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs uppercase tracking-wider rounded-lg transition duration-300 mt-2">
                    Join Ecosystem
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 md:py-24 max-w-4xl mx-auto px-4 md:px-8 border-b border-zinc-900">
        <div className="animate-on-scroll space-y-2 mb-12 text-center">
          <p className="text-xs font-display font-bold uppercase tracking-widest text-rose-500">FAQ</p>
          <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight shimmer-text">FREQUENTLY ASKED QUESTIONS</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-rose-600 to-rose-400 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="space-y-4">
          {[
            {
              q: "How do we register our team for BOTLEAGUE?",
              a: "To register, click the 'Register Team' button in the navigation header or select 'Register' on any upcoming city qualifier card. Provide your team details, division class preference, and affiliation. Our region manager will verify your credentials and approve your team profile."
            },
            {
              q: "What technical rules apply to combat robots?",
              a: "Regulations vary by competition category. Visual block-programming robots under 2kg compete in Mini Makers, whereas Robo Minds permits heavyweight custom builds up to 15kg equipped with active spinners, wedges, or lifters. All active-weapon robots must clear full safety tests before matches."
            },
            {
              q: "Are there registration fees for the tournaments?",
              a: "No! Entry into the local qualifiers, city bracket events, and digital ranking leaderboards is 100% free of charge for approved student and hobbyist teams. Televised championship series are funded entirely by our corporate sponsors and institutional partners."
            },
            {
              q: "Can I participate if I don't have a team yet?",
              a: "Absolutely. Join the ecosystem by registering as a Community Member. Once registered, you will receive our Discord community server link. There, you can access dedicated matchmaking channels to find builders, pilots, and programmers looking to team up."
            }
          ].map((faq, index) => (
            <div 
              key={index}
              className="animate-on-scroll bg-zinc-900/80 backdrop-blur-md border border-zinc-850 hover:border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300"
            >
              <button 
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-sm sm:text-base text-white hover:text-rose-400 transition"
              >
                <span>{faq.q}</span>
                <span className="text-lg font-mono text-zinc-500">
                  {expandedFaq === index ? '−' : '+'}
                </span>
              </button>
              
              <div 
                className={`transition-all duration-350 ease-in-out ${
                  expandedFaq === index ? 'max-h-40 border-t border-zinc-900/60 py-4 px-6 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                }`}
              >
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sponsors & Partners Section */}
      <section className="py-16 md:py-20 bg-zinc-950/50 max-w-7xl mx-auto px-4 md:px-8 border-b border-zinc-900">
        <div className="space-y-12">
          <div className="text-center">
            <h4 className="font-display font-bold text-xs tracking-widest text-zinc-500 uppercase">INSTITUTIONAL SPONSORS & PARTNERS</h4>
            <div className="w-8 h-[2px] bg-zinc-800 mx-auto mt-3"></div>
          </div>
          
          <div className="space-y-8 opacity-65">
            {/* Row 1 */}
            <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 text-zinc-400 font-display font-extrabold text-sm md:text-base">
              <span className="hover:text-white transition duration-300 cursor-default tracking-tight">NIT DELHI</span>
              <span className="hover:text-white transition duration-300 cursor-default tracking-tight flex items-center gap-1">
                <Flame className="h-4.5 w-4.5 text-rose-600" /> INDIAN BIT
              </span>
              <span className="hover:text-white transition duration-300 cursor-default tracking-tight">NIT SILCHAR</span>
            </div>

            {/* Row 2 */}
            <div className="flex flex-wrap items-center justify-center gap-10 md:gap-16 text-zinc-400 font-display font-extrabold text-sm md:text-base">
              <span className="hover:text-white transition duration-300 cursor-default tracking-tight">DELHIVERY ROBOTICS</span>
              <span className="hover:text-white transition duration-300 cursor-default tracking-tight">IIT BOMBAY</span>
              <span className="hover:text-white transition duration-300 cursor-default tracking-tight">GENERAL ROBOTICS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-zinc-900 pb-12">
          
          {/* Logo & Pitch */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="h-8 w-8 bg-zinc-900 border border-zinc-700/60 rounded-lg flex items-center justify-center">
                <Swords className="h-4.5 w-4.5 text-rose-500" />
              </div>
              <span className="font-display font-black text-xl tracking-tighter text-white">
                BOT<span className="text-rose-600">LEAGUE</span>
              </span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed">
              India's premier competitive robotics ecosystem. Building the next generation of engineers, makers, and innovators through high-octane hardware sport.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h5 className="font-display font-black text-xs uppercase tracking-widest text-zinc-400">Quick Links</h5>
            <ul className="space-y-2 text-xs text-zinc-500">
              <li><a href="#events" className="hover:text-rose-500 transition">The Arena</a></li>
              <li><a href="#events" className="hover:text-rose-500 transition">Episodes</a></li>
              <li><a href="#ranks" className="hover:text-rose-500 transition">National Rankings</a></li>
              <li><a href="#programs" className="hover:text-rose-500 transition">Programs</a></li>
              <li><a href="#" className="hover:text-rose-500 transition">Rulebooks</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="space-y-4">
            <h5 className="font-display font-black text-xs uppercase tracking-widest text-zinc-400">Company</h5>
            <ul className="space-y-2 text-xs text-zinc-500">
              <li><a href="#" className="hover:text-rose-500 transition">Join the Team</a></li>
              <li><a href="#" className="hover:text-rose-500 transition">Sponsorships</a></li>
              <li><a href="#" className="hover:text-rose-500 transition">Help Center</a></li>
              <li><a href="#" className="hover:text-rose-500 transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-rose-500 transition">Legal & Privacy</a></li>
            </ul>
          </div>

          {/* Newsletter / Social */}
          <div className="space-y-4">
            <h5 className="font-display font-black text-xs uppercase tracking-widest text-zinc-400">Join the Newsletter</h5>
            <p className="text-xs text-zinc-500 leading-relaxed">Get the latest match results, rulebook updates, and qualifiers directly to your inbox.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email"
                className="px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition flex-grow"
              />
              <button className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs uppercase rounded-lg transition duration-300">
                Join
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-zinc-600">
            © {new Date().getFullYear()} BOTLEAGUE. All Rights Reserved. Implemented for AI Shopping Assistant Assignment.
          </p>
          <div className="flex items-center gap-6 text-zinc-500 text-xs">
            <span className="hover:text-rose-500 transition cursor-pointer">YouTube</span>
            <span className="hover:text-rose-500 transition cursor-pointer">Instagram</span>
            <span className="hover:text-rose-500 transition cursor-pointer">Facebook</span>
            <span className="hover:text-rose-500 transition cursor-pointer">Twitter (X)</span>
          </div>
        </div>
      </footer>

      {/* EVENT REGISTRATION MODAL */}
      {registeringCity && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            onClick={() => setRegisteringCity(null)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          ></div>
          
          {/* Modal Box */}
          <div className="relative bg-zinc-900 border border-zinc-800 rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4">
            <div className="space-y-1">
              <h3 className="font-display font-black text-lg text-white">REGISTER FOR EVENT</h3>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-semibold font-display">City: {registeringCity}</p>
            </div>

            <form onSubmit={handleEventRegister} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Team / Participant Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Team Invictus" 
                  value={registerName}
                  onChange={(e) => setRegisterName(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">Leader Email Address</label>
                <input 
                  type="email" 
                  required
                  placeholder="e.g. leader@invictus.com" 
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-lg text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-rose-600 transition"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button 
                  type="button"
                  onClick={() => setRegisteringCity(null)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-display font-bold text-xs uppercase tracking-wider rounded-lg transition"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white font-display font-bold text-xs uppercase tracking-wider rounded-lg transition"
                >
                  Confirm Register
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
