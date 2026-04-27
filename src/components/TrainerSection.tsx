'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function TrainerSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imgWrapRef.current) {
        gsap.fromTo(imgWrapRef.current,
          { opacity: 0, x: -40 },
          {
            opacity: 1, x: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          }
        );
      }

      if (textRef.current) {
        gsap.fromTo(Array.from(textRef.current.children),
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="trainer">
      <div className="trainer__inner">
        <div ref={imgWrapRef} className="trainer__img-wrap">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="trainer__img" src="/images/kevin-ryan.jpg" alt="Kevin Ryan" />
          <div className="trainer__img-border" />
        </div>
        <div ref={textRef}>
          <div className="trainer__tag">The Trainer</div>
          <h2 className="trainer__title">
            Born from <em>passion,</em><br />built on <em>precision</em>
          </h2>
          <p className="trainer__body">
            From County Tipperary to the Hambleton Hills. Kevin Ryan has built one of
            British racing&apos;s most respected operations — an instinct for finding
            champions where others see unknowns.
          </p>
          <p className="trainer__body">
            The first European trainer to win the Breeders&apos; Cup Turf Sprint.
            Over 1,900 winners. A family-run yard with a record that speaks for itself.
          </p>
          <div className="trainer__stats">
            <div>
              <div className="trainer__stat-val">90</div>
              <div className="trainer__stat-label">Acres</div>
            </div>
            <div>
              <div className="trainer__stat-val">50+</div>
              <div className="trainer__stat-label">Stakes Wins</div>
            </div>
            <div>
              <div className="trainer__stat-val">£30M+</div>
              <div className="trainer__stat-label">Prize Money</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
