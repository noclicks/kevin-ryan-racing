'use client';

import { useState, useCallback } from 'react';
import SmoothScroll from '@/components/SmoothScroll';
import CustomCursor from '@/components/CustomCursor';
import Preloader from '@/components/Preloader';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import TrainerSection from '@/components/TrainerSection';
import HorseGallery from '@/components/HorseGallery';
import VoiceNotes from '@/components/VoiceNotes';
import Winners from '@/components/Winners';
import Facilities from '@/components/Facilities';
import HorsesForSale from '@/components/HorsesForSale';
import Ownership from '@/components/Ownership';
import Contact from '@/components/Contact';
import RecentWinners from '@/components/RecentWinners';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  return (
    <SmoothScroll>
      <CustomCursor />
      <Preloader onComplete={handlePreloaderComplete} />

      {/* Navigation */}
      <nav className="nav">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="nav__logo" src="/images/logo-2.png" alt="Kevin Ryan Racing" />
        <ul className="nav__links">
          <li><a className="nav__link" href="#horses">Horses</a></li>
          <li><a className="nav__link" href="#updates">From The Yard</a></li>
          <li><a className="nav__link" href="#winners">Winners</a></li>
          <li><a className="nav__link" href="#ownership">Ownership</a></li>
          <li><a className="nav__link" href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Sections */}
      <Hero isReady={isLoaded} />
      <Marquee />
      <RecentWinners />
      <TrainerSection />
      <HorseGallery />
      <VoiceNotes />
      <Winners />
      <Facilities />
      <HorsesForSale />
      <Ownership />
      <Contact />

      {/* Footer */}
      <footer className="footer">
        <div className="footer__brand">Kevin Ryan Racing</div>
        <div className="footer__legal">
          Hambleton Lodge, Thirsk, North Yorkshire — Demo Concept by NoClicks
        </div>
      </footer>

      <div className="demo-badge">Concept Demo</div>
    </SmoothScroll>
  );
}
