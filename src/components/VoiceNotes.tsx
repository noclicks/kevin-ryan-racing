'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const posts = [
  {
    featured: true,
    image: '/images/bc-race.jpg',
    tag: 'Gallops Report',
    date: '25 Apr 2026',
    title: 'Lord Capulet impresses in morning work ahead of step up in class',
    excerpt: 'The four-year-old worked over seven furlongs on the main gallop and pulled away from his lead horse with real authority. We\'re looking at a step up in class next time — he\'s come out of his Newcastle win in terrific order.',
    hasAudio: true,
  },
  {
    featured: false,
    image: '/images/kevin-ryan.jpg',
    tag: 'Two-Year-Olds',
    date: '24 Apr 2026',
    title: 'Early signs suggest exciting crop of juveniles for 2026',
    excerpt: 'Busy morning on the gallops. The two-year-olds are starting to show their hand — one or two could be early runners.',
  },
  {
    featured: false,
    image: '/images/stallion.jpg',
    tag: 'Weekend Runners',
    date: '23 Apr 2026',
    title: 'Three runners declared for Saturday including exciting York filly',
    excerpt: 'The filly at York has been working out of her skin and I\'d be disappointed if she doesn\'t run a big race.',
  },
];

export default function VoiceNotes() {
  const sectionRef = useRef<HTMLElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const smallRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from('.yard__tag', {
        opacity: 0, y: 20, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.yard__header', start: 'top 85%' },
      });
      gsap.from('.yard__title', {
        opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', delay: 0.1,
        scrollTrigger: { trigger: '.yard__header', start: 'top 85%' },
      });

      // Featured card reveal
      if (featuredRef.current) {
        gsap.from(featuredRef.current, {
          opacity: 0, y: 40, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: featuredRef.current, start: 'top 85%' },
        });
      }

      // Small cards stagger
      smallRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          opacity: 0, y: 30, duration: 0.7, ease: 'power3.out', delay: i * 0.12,
          scrollTrigger: { trigger: el, start: 'top 88%' },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const featured = posts[0];
  const smallPosts = posts.slice(1);

  return (
    <section className="yard" id="updates" ref={sectionRef}>
      <div className="yard__inner">
        <div className="yard__header">
          <div className="yard__tag">From The Yard</div>
          <h2 className="yard__title">
            News &amp; insights from<br /><em>Hambleton Lodge</em>
          </h2>
        </div>

        <div className="yard__grid">
          {/* Featured post */}
          <div className="yard__featured" ref={featuredRef}>
            <div className="yard__featured-img-wrap">
              <img
                src={featured.image}
                alt={featured.title}
                className="yard__featured-img"
              />
              <div className="yard__featured-overlay" />
              {featured.hasAudio && (
                <button className="yard__audio-pill">
                  <span className="yard__audio-icon" />
                  <span className="yard__audio-bars">
                    <span /><span /><span /><span />
                  </span>
                  Listen
                </button>
              )}
            </div>
            <div className="yard__featured-content">
              <div className="yard__post-meta">
                <span className="yard__post-tag">{featured.tag}</span>
                <span className="yard__post-date">{featured.date}</span>
              </div>
              <h3 className="yard__featured-title">{featured.title}</h3>
              <p className="yard__featured-excerpt">{featured.excerpt}</p>
              <a href="#" className="yard__read-more">Read Article</a>
            </div>
          </div>

          {/* Stacked small posts */}
          <div className="yard__stack">
            {smallPosts.map((post, i) => (
              <div
                key={i}
                ref={el => { smallRefs.current[i] = el; }}
                className="yard__card"
              >
                <div className="yard__card-img-wrap">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="yard__card-img"
                  />
                  <div className="yard__card-overlay" />
                </div>
                <div className="yard__card-content">
                  <div className="yard__post-meta">
                    <span className="yard__post-tag">{post.tag}</span>
                    <span className="yard__post-date">{post.date}</span>
                  </div>
                  <h4 className="yard__card-title">{post.title}</h4>
                  <p className="yard__card-excerpt">{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
