'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(ref.current, {
          yPercent: -100,
          duration: 0.8,
          ease: 'power3.inOut',
          onComplete,
        });
      },
    });

    // Count from 0 to 100
    tl.to({ val: 0 }, {
      val: 100,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: function () {
        if (counterRef.current) {
          counterRef.current.textContent = Math.round(this.targets()[0].val).toString();
        }
      },
    }, 0);

    // Progress line
    tl.to(lineRef.current, {
      width: '100%',
      duration: 2.2,
      ease: 'power2.inOut',
    }, 0);

    // Pause at 100
    tl.to({}, { duration: 0.3 });
  }, [onComplete]);

  return (
    <div ref={ref} className="preloader">
      <div ref={counterRef} className="preloader__counter">0</div>
      <div className="preloader__text">Hambleton Lodge</div>
      <div ref={lineRef} className="preloader__line" />
    </div>
  );
}
