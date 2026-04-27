'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Ownership() {
  const sectionRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (innerRef.current) {
        gsap.fromTo(innerRef.current,
          { y: 60, opacity: 0, scale: 0.97 },
          {
            y: 0, opacity: 1, scale: 1, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' },
          }
        );
      }

      if (featuresRef.current) {
        gsap.fromTo(Array.from(featuresRef.current.children),
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power2.out',
            scrollTrigger: { trigger: featuresRef.current, start: 'top 90%' },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="ownership" id="ownership">
      <div ref={innerRef} className="ownership__inner">
        <div className="ownership__tag">Own The Moment</div>
        <h2 className="ownership__title">
          More than <em>ownership.</em><br />
          A front-row seat to<br /><em>every moment.</em>
        </h2>
        <p className="ownership__body">
          From early morning gallops across the Hambleton Hills to the roar of the
          crowd on race day — this is racing at its finest.
        </p>
        <button className="cta-btn">Enquire About Ownership</button>
        <div ref={featuresRef} className="ownership__features">
          <div className="ownership__feature">
            <div className="ownership__feature-num">I</div>
            <div className="ownership__feature-title">Insider Access</div>
            <div className="ownership__feature-desc">Daily voice updates. Know your horse&apos;s progress before anyone else.</div>
          </div>
          <div className="ownership__feature">
            <div className="ownership__feature-num">II</div>
            <div className="ownership__feature-title">Race Day</div>
            <div className="ownership__feature-desc">Badges, hospitality and the thrill of the parade ring.</div>
          </div>
          <div className="ownership__feature">
            <div className="ownership__feature-num">III</div>
            <div className="ownership__feature-title">Yard Visits</div>
            <div className="ownership__feature-desc">Walk the gallops. Meet your horse. See what creates champions.</div>
          </div>
        </div>
      </div>
    </section>
  );
}
