import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function TalentSpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: -8,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(
          imageRef.current,
          { x: '-60vw', scale: 0.85, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          textRef.current?.querySelector('h2') || [],
          { x: '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.08
        )
        .fromTo(
          textRef.current?.querySelectorAll('.fade-in') || [],
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, ease: 'none' },
          0.15
        );

      // EXIT (70% - 100%)
      scrollTl
        .to(imageRef.current, { x: '-20vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .to(textRef.current?.querySelector('h2') || [], { x: '18vw', opacity: 0, ease: 'power2.in' }, 0.75)
        .to(textRef.current?.querySelectorAll('.fade-in') || [], { y: -18, opacity: 0, ease: 'power2.in' }, 0.8);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
    >
      {/* Left Circle Photo */}
      <div
        ref={imageRef}
        className="absolute left-[7vw] top-[14vh] md:top-[18vh]"
        style={{ width: 'min(34vw, 420px)', height: 'min(34vw, 420px)' }}
      >
        <div className="circle-shadow h-full w-full overflow-hidden rounded-full">
          <img
            src="/images/collaboration.jpg"
            alt="Team collaboration"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Right Text */}
      <div
        ref={textRef}
        className="absolute left-[7vw] top-[50vh] w-[86vw] md:left-[56vw] md:top-[18vh] md:w-[38vw]"
      >
        <h2 className="heading-lg mb-6 text-3xl text-[#111114] md:text-4xl lg:text-5xl">
          GREAT TEAMS START WITH GREAT TALENT.
        </h2>
        <p className="fade-in mb-8 text-base leading-relaxed text-[#6D6D70] md:text-lg">
          Post a role, set your criteria, and meet candidates who are ready to
          ship—curated by humans, supported by smart filters.
        </p>
        <button className="fade-in btn-primary inline-flex items-center gap-2">
          Post a job
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
