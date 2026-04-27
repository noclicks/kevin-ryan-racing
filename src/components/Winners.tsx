'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const winners = [
  { race: 'Breeders\' Cup Turf Sprint', name: 'Glass Slippers', grade: 'G1', year: '2020' },
  { race: 'Prix du Jockey Club', name: 'The Grey Gatsby', grade: 'G1', year: '2014' },
  { race: 'Irish Champion Stakes', name: 'The Grey Gatsby', grade: 'G1', year: '2014' },
  { race: 'Diamond Jubilee Stakes', name: 'Hello Youmzain', grade: 'G1', year: '2020' },
  { race: 'Sprint Cup', name: 'Emaraaty Ana', grade: 'G1', year: '2019' },
];

export default function Winners() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        xPercent: -15, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      });

      itemsRef.current.forEach((item, i) => {
        if (!item) return;
        gsap.to(item, {
          opacity: 1, x: 0, duration: 0.6, ease: 'power3.out',
          delay: i * 0.05,
          scrollTrigger: { trigger: item, start: 'top 85%' },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="winners" id="winners">
      <div ref={bgRef} className="winners__bg">WINNERS</div>
      <div className="winners__inner">
        <div className="winners__header">
          <div className="winners__tag">Roll of Honour</div>
          <h2 className="winners__title">
            Moments that<br /><em>define everything</em>
          </h2>
        </div>
        {winners.map((w, i) => (
          <div key={i} ref={el => { itemsRef.current[i] = el; }} className="winners__item">
            <div className="winners__race">{w.race}</div>
            <div className="winners__name">{w.name} <span className="winners__grade">{w.grade}</span></div>
            <div className="winners__year">{w.year}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
