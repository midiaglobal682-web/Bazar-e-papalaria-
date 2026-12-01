import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { UniverseSection } from './components/UniverseSection';
import { VarietySection } from './components/VarietySection';
import { TrustReviewsSection } from './components/TrustReviewsSection';
import { LocationSection } from './components/LocationSection';
import { ContactFinaleSection } from './components/ContactFinaleSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => window.removeEventListener('load', onLoad);
  }, []);

  return (
    <div className="min-h-screen bg-[#11131C] text-[#FAF6EE]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-md focus:bg-[#FFD600] focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-bold focus:text-[#11131C]"
      >
        Ir para o conteúdo principal
      </a>

      <Navbar />

      <main id="conteudo-principal">
        <HeroSection />
        <UniverseSection />
        <VarietySection />
        <TrustReviewsSection />
        <LocationSection />
        <ContactFinaleSection />
      </main>
    </div>
  );
}

export default App;
