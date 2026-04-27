'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SplitType from 'split-type';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ isReady }: { isReady: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const horseRef = useRef<HTMLImageElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [counters, setCounters] = useState([0, 0, 0, 0]);

  useEffect(() => {
    if (!isReady || !titleRef.current) return;

    // Split the title text into characters
    const split = new SplitType(titleRef.current, {
      types: 'chars',
      tagName: 'span',
    });

    const tl = gsap.timeline({ delay: 0.2 });

    // Eyebrow slide up
    tl.fromTo(eyebrowRef.current?.querySelector('span') || eyebrowRef.current, 
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0
    );

    // Characters reveal — staggered
    tl.fromTo(split.chars || [],
      { y: '110%', opacity: 0 },
      { y: '0%', opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.02 }, 0.3
    );

    // Gold line draws
    tl.to(ruleRef.current, { width: 80, duration: 0.6, ease: 'power2.out' }, 1.0);

    // Subtitle fades up
    tl.to(subRef.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 1.1);

    // Horse cutout enters from right
    tl.to(horseRef.current, {
      opacity: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out',
    }, 0.5);

    // Stats bar
    tl.to(statsRef.current, { opacity: 1, duration: 0.6 }, 1.3);

    // Counter animation
    const targets = [1900, 27, 120, 8];
    targets.forEach((target, i) => {
      tl.to({ val: 0 }, {
        val: target,
        duration: 1.5,
        ease: 'power1.out',
        onUpdate: function () {
          setCounters(prev => {
            const next = [...prev];
            next[i] = Math.round(this.targets()[0].val);
            return next;
          });
        },
      }, 1.4);
    });

    // Parallax on scroll
    gsap.to(titleRef.current, {
      yPercent: 30, opacity: 0.2, ease: 'none',
      scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
    });

    gsap.to(horseRef.current, {
      yPercent: -20, ease: 'none',
      scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
    });

    if (videoRef.current) {
      gsap.to(videoRef.current, {
        scale: 1.3, ease: 'none',
        scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
    }

    return () => {
      split.revert();
    };
  }, [isReady]);

  const stats = [
    { num: counters[0], label: 'Winners +' },
    { num: counters[1], label: 'Years Training' },
    { num: counters[2], label: 'In Training' },
    { num: counters[3], label: 'Group 1 Wins' },
  ];

  return (
    <section ref={sectionRef} className="hero">
      <div className="hero__video-wrap">
        <video
          ref={videoRef}
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          src="/video/hero.mp4"
        />
      </div>
      <div className="hero__overlay" />
      <div className="hero__grain" />

      <div className="hero__content">
        <div className="hero__text">
          <div ref={eyebrowRef} className="hero__eyebrow">
            <span>Est. 1998 — Hambleton Lodge, North Yorkshire</span>
          </div>
          <h1 ref={titleRef} className="hero__title">
            Precision. Power.{' '}
            <span className="hero__title--italic">Legacy.</span>
          </h1>
          <div ref={ruleRef} className="hero__rule" />
          <p ref={subRef} className="hero__sub">
            Where champions are forged against the backdrop of the Hambleton Hills.
            Every stride engineered. Every detail refined.
          </p>
        </div>
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={horseRef}
        className="hero__horse"
        src="/images/glass-slippers-hero.png"
        alt="Glass Slippers"
      />

      <div ref={statsRef} className="hero__stats">
        {stats.map((s, i) => (
          <div key={i} className="hero__stat">
            <div className="hero__stat-num">{s.num.toLocaleString()}</div>
            <div className="hero__stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
