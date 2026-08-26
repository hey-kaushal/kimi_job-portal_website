import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function ApplyCTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bandRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const sublineRef = useRef<HTMLParagraphElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Pulse animation for CTA
      gsap.to(ctaRef.current, {
        scale: 1.02,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(
          bandRef.current,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', transformOrigin: 'left' },
          0
        )
        .fromTo(
          headlineRef.current,
          { x: '-50vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.08
        )
        .fromTo(
          ctaRef.current,
          { x: '50vw', scale: 0.9, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0.12
        )
        .fromTo(
          sublineRef.current,
          { opacity: 0 },
          { opacity: 1, ease: 'none' },
          0.2
        );

      // EXIT (70% - 100%)
      scrollTl
        .to(headlineRef.current, { x: '-16vw', opacity: 0, ease: 'power2.in' }, 0.75)
        .to(ctaRef.current, { x: '20vw', opacity: 0, ease: 'power2.in' }, 0.75)
        .to(sublineRef.current, { opacity: 0, ease: 'power2.in' }, 0.8)
        .to(bandRef.current, { scaleX: 0, ease: 'power2.in', transformOrigin: 'right' }, 0.8);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
    >
      {/* Dark Band */}
      <div
        ref={bandRef}
        className="absolute left-0 right-0 top-1/2 flex h-[52vh] -translate-y-1/2 items-center justify-between bg-[#0B0B0D] px-[7vw]"
      >
        <h2
          ref={headlineRef}
          className="heading-lg w-[50vw] text-3xl text-white md:text-4xl lg:text-5xl"
        >
          READY FOR WHAT'S NEXT?
        </h2>

        <div className="flex flex-col items-start">
          <button
            ref={ctaRef}
            onClick={() => navigate('/jobs')}
            className="btn-primary bg-[#2F8E92] px-8 py-4 text-base"
          >
            Apply now
          </button>
          <p ref={sublineRef} className="mt-4 text-sm text-white/60">
            Join 180,000+ professionals hiring smarter.
          </p>
        </div>
      </div>
    </section>
  );
}
