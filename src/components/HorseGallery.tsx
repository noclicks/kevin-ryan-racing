'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const horses = [
  {
    name: 'Glass Slippers',
    detail: 'Breeders\' Cup Turf Sprint — Keeneland, 2020',
    desc: 'The first European-trained winner of the Breeders\' Cup Turf Sprint. Three Group 1 victories. A filly who defined an era at Hambleton Lodge.',
    badge: 'Group 1 Winner',
    img: '/images/bc-finish.jpg',
  },
  {
    name: 'The Grey Gatsby',
    detail: 'Prix du Jockey Club & Irish Champion Stakes — 2014',
    desc: 'Two Group 1 victories in a single season. French Derby winner. A horse who proved Hambleton Lodge could compete with the very best.',
    badge: 'Classic Winner',
    img: '/images/bc-race.jpg',
  },
  {
    name: 'Hello Youmzain',
    detail: 'Diamond Jubilee Stakes — Royal Ascot, 2020',
    desc: 'Group 1 sprint sensation. Diamond Jubilee winner at the greatest meeting in the world. Electric speed, impeccable timing.',
    badge: 'Royal Ascot Winner',
    img: '/images/stallion.jpg',
  },
  {
    name: 'Emaraaty Ana',
    detail: 'Sprint Cup — Haydock, 2019',
    desc: 'From Gimcrack winner to Group 1 Sprint Cup champion. Another demonstration of Kevin Ryan\'s ability to develop raw speed into elite talent.',
    badge: 'Sprint Champion',
    img: '/images/glass-slippers-hero.png',
    imgStyle: { objectFit: 'contain' as const, background: '#0a0a0a' },
  },
];

export default function HorseGallery() {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [currentIdx, setCurrentIdx] = useState(1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalScroll = track.scrollWidth - window.innerWidth;

    const tween = gsap.to(track, {
      x: () => -totalScroll,
      ease: 'none',
      scrollTrigger: {
        trigger: pinRef.current,
        start: 'top top',
        end: () => `+=${totalScroll}`,
        scrub: 0.6,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(horses.length, Math.floor(self.progress * horses.length) + 1);
          setCurrentIdx(idx);
        },
      },
    });

    return () => { tween.kill(); };
  }, []);

  return (
    <section className="gallery" id="horses">
      <div ref={pinRef} className="gallery__sticky">
        <div className="gallery__header">
          <div className="gallery__tag">The Stable</div>
          <h2 className="gallery__title">Champions in <em>motion</em></h2>
        </div>
        <div className="gallery__counter">
          {String(currentIdx).padStart(2, '0')} / {String(horses.length).padStart(2, '0')}
        </div>
        <div ref={trackRef} className="gallery__track">
          {horses.map((horse, i) => (
            <div key={i} className="gallery__card">
              <div className="gallery__card-num">{String(i + 1).padStart(2, '0')}</div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={horse.img} alt={horse.name} style={horse.imgStyle} />
              <div className="gallery__card-overlay" />
              <div className="gallery__card-badge">{horse.badge}</div>
              <div className="gallery__card-content">
                <div className="gallery__card-name">{horse.name}</div>
                <div className="gallery__card-detail">{horse.detail}</div>
                <div className="gallery__card-desc">{horse.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
