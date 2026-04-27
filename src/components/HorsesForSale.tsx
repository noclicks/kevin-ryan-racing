'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const horses = [
  {
    name: 'Bay Colt',
    sire: 'Kodiac — Danehill mare',
    age: '3yo',
    image: '/images/bc-finish.jpg',
    desc: 'A strong, scopey colt who has shown a good attitude in everything he\'s done. Should be suited by six to seven furlongs.',
  },
  {
    name: 'Dark Angel Filly',
    sire: 'Dark Angel — Pivotal mare',
    age: '2yo',
    image: '/images/bc-race.jpg',
    desc: 'A sharp, precocious filly with a lovely action. She\'s done everything right and could be an early runner.',
  },
  {
    name: 'Dubawi Colt',
    sire: 'Dubawi — Galileo mare',
    age: '3yo',
    image: '/images/stallion.jpg',
    desc: 'A beautifully bred colt with plenty of quality. He\'ll want further in time and is one for the second half of the season.',
  },
];

export default function HorsesForSale() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.from('.sale__tag', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.sale__header', start: 'top 85%' },
      });
      gsap.from('.sale__title', {
        opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: '.sale__header', start: 'top 85%' },
      });

      // Cards stagger
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          opacity: 0, y: 40, duration: 0.8, ease: 'power3.out',
          delay: i * 0.12,
          scrollTrigger: { trigger: card, start: 'top 88%' },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="sale" id="horses-for-sale" ref={sectionRef}>
      <div className="sale__inner">
        <div className="sale__header">
          <div className="sale__tag">Available Horses</div>
          <h2 className="sale__title">
            Horses for <em>sale</em>
          </h2>
        </div>

        <div className="sale__grid">
          {horses.map((h, i) => (
            <div
              key={i}
              ref={el => { cardRefs.current[i] = el; }}
              className="sale__card"
            >
              <div className="sale__card-img-wrap">
                <img src={h.image} alt={h.name} className="sale__card-img" />
                <div className="sale__card-overlay" />
                <span className="sale__card-age">{h.age}</span>
              </div>
              <div className="sale__card-body">
                <h3 className="sale__card-name">{h.name}</h3>
                <div className="sale__card-sire">{h.sire}</div>
                <p className="sale__card-desc">{h.desc}</p>
                <button className="cta-btn sale__enquire">Enquire</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
