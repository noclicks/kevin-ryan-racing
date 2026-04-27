'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const recentWinners = [
  { date: '23 Apr', course: 'Beverley', distance: '5f', horse: 'Matteo', jockey: 'K Stott', position: '1/9', odds: '2/1F' },
  { date: '22 Apr', course: 'Catterick', distance: '5f', horse: 'Lucius Aurelius', jockey: 'J Nicholls', position: '1/8', odds: '11/2' },
  { date: '21 Apr', course: 'Pontefract', distance: '6f', horse: 'Lady Youmzain', jockey: 'K Stott', position: '1/4', odds: '4/5F' },
  { date: '20 Apr', course: 'Newcastle', distance: '7f', horse: 'Lord Capulet', jockey: 'K Stott', position: '1/14', odds: '9/2' },
  { date: '18 Apr', course: 'Thirsk', distance: '7f', horse: 'Inishbeg', jockey: 'K Stott', position: '1/14', odds: '4/1' },
];

export default function RecentWinners() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.rw__tag', {
        opacity: 0, y: 14, duration: 0.6, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 90%' },
      });

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          opacity: 0, y: 24, duration: 0.6, ease: 'power3.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 88%' },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="rw" ref={sectionRef}>
      <div className="rw__inner">
        <div className="rw__tag">Recent Form</div>
        <div className="rw__track">
          {recentWinners.map((w, i) => (
            <div
              key={i}
              ref={el => { cardRefs.current[i] = el; }}
              className="rw__card"
            >
              <div className="rw__card-top">
                <span className="rw__badge">W</span>
                <span className="rw__date">{w.date}</span>
              </div>
              <div className="rw__horse">{w.horse}</div>
              <div className="rw__course">{w.course} — {w.distance}</div>
              <div className="rw__detail">{w.jockey} &middot; {w.position} &middot; {w.odds}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
