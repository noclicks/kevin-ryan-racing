'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  {
    name: 'Gallops',
    desc: 'World-class all-weather and turf gallops maintained to the highest standard, providing ideal training surfaces year-round.',
    icon: '⟋',
  },
  {
    name: 'Equine Spa',
    desc: 'State-of-the-art cold saltwater spa for post-exercise recovery, treating soft tissue injuries and promoting circulation.',
    icon: '◎',
  },
  {
    name: 'Horse Walkers',
    desc: 'Covered six-horse walkers used for warming up, cooling down, and gentle exercise on rest days.',
    icon: '↻',
  },
  {
    name: 'Treadmill',
    desc: 'Equine treadmill for controlled conditioning work and rehabilitation, allowing precise monitoring of each horse.',
    icon: '▥',
  },
];

export default function Facilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.from('.facilities__tag', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.facilities__header', start: 'top 85%' },
      });
      gsap.from('.facilities__title', {
        opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: '.facilities__header', start: 'top 85%' },
      });

      // Cards stagger
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          opacity: 0, y: 40, scale: 0.97, duration: 0.8, ease: 'power3.out',
          delay: i * 0.1,
          scrollTrigger: { trigger: card, start: 'top 88%' },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="facilities" id="facilities" ref={sectionRef}>
      <div className="facilities__inner">
        <div className="facilities__header">
          <div className="facilities__tag">The Yard</div>
          <h2 className="facilities__title">
            World-class <em>facilities</em>
          </h2>
        </div>

        <div className="facilities__grid">
          {facilities.map((f, i) => (
            <div
              key={i}
              ref={el => { cardRefs.current[i] = el; }}
              className="facilities__card"
            >
              <div className="facilities__card-icon">{f.icon}</div>
              <h3 className="facilities__card-name">{f.name}</h3>
              <p className="facilities__card-desc">{f.desc}</p>
              <div className="facilities__card-line" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
