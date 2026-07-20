import Header from './components/Header';
import Hero from './components/Hero';
import Competitions from './components/Competitions';
import UserJourney from './components/UserJourney';
import WhatIsBotleague from './components/WhatIsBotleague';
import Categories from './components/Categories';
import Disciplines from './components/Disciplines';
import LeagueAdvantage from './components/LeagueAdvantage';
import JoinEcosystem from './components/JoinEcosystem';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#1A1919] text-white overflow-x-hidden select-none antialiased">
      <Header />
      <Hero />
      <Competitions />
      <UserJourney />
      <WhatIsBotleague />
      <Categories />
      <Disciplines />
      <LeagueAdvantage />
      <JoinEcosystem />
      <Footer />
    </div>
  );
}
