'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column
      gsap.from('.contact__info', {
        opacity: 0, x: -30, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.contact__inner', start: 'top 80%' },
      });

      // Right column (form)
      gsap.from('.contact__form', {
        opacity: 0, x: 30, duration: 0.8, ease: 'power3.out', delay: 0.15,
        scrollTrigger: { trigger: '.contact__inner', start: 'top 80%' },
      });

      // Form fields stagger
      gsap.from('.contact__field', {
        opacity: 0, y: 20, duration: 0.6, ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.contact__form', start: 'top 85%' },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="contact" id="contact" ref={sectionRef}>
      <div className="contact__inner">
        {/* Left — Info */}
        <div className="contact__info">
          <div className="contact__tag">Get In Touch</div>
          <h2 className="contact__title">
            Contact <em>the yard</em>
          </h2>
          <p className="contact__body">
            Whether you&rsquo;re interested in ownership, have a horse to place in training,
            or simply want to arrange a visit — we&rsquo;d love to hear from you.
          </p>

          <div className="contact__details">
            <div className="contact__detail">
              <div className="contact__detail-label">Address</div>
              <div className="contact__detail-value">
                Hambleton Lodge<br />
                Hambleton, Thirsk<br />
                North Yorkshire, YO7 2QG
              </div>
            </div>
            <div className="contact__detail">
              <div className="contact__detail-label">Telephone</div>
              <div className="contact__detail-value">+44 (0)1845 597 790</div>
            </div>
            <div className="contact__detail">
              <div className="contact__detail-label">Email</div>
              <div className="contact__detail-value">info@kevinryanracing.com</div>
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <form className="contact__form" onSubmit={(e) => e.preventDefault()}>
          <div className="contact__field">
            <label className="contact__label" htmlFor="name">Name</label>
            <input className="contact__input" type="text" id="name" placeholder="Your full name" />
          </div>
          <div className="contact__field">
            <label className="contact__label" htmlFor="email">Email</label>
            <input className="contact__input" type="email" id="email" placeholder="Your email address" />
          </div>
          <div className="contact__field">
            <label className="contact__label" htmlFor="subject">Subject</label>
            <select className="contact__input contact__select" id="subject">
              <option value="">Select a subject</option>
              <option value="ownership">Ownership Enquiry</option>
              <option value="training">Training</option>
              <option value="horses-for-sale">Horses For Sale</option>
              <option value="visit">Yard Visit</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="contact__field">
            <label className="contact__label" htmlFor="message">Message</label>
            <textarea className="contact__input contact__textarea" id="message" rows={5} placeholder="Your message" />
          </div>
          <button className="cta-btn contact__submit" type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}
