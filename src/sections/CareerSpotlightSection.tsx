import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function CareerSpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        y: -6,
        duration: 3.2,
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
          { x: '-70vw', scale: 0.8, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          textRef.current?.querySelector('h2') || [],
          { x: '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0.05
        )
        .fromTo(
          textRef.current?.querySelectorAll('.fade-in') || [],
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.08, ease: 'none' },
          0.12
        );

      // EXIT (70% - 100%)
      scrollTl
        .to(imageRef.current, { x: '-22vw', opacity: 0, ease: 'power2.in' }, 0.7)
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
        style={{ width: 'min(38vw, 480px)', height: 'min(38vw, 480px)' }}
      >
        <div className="circle-shadow h-full w-full overflow-hidden rounded-full">
          <img
            src="/images/career-portrait.jpg"
            alt="Career professional"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Right Text */}
      <div
        ref={textRef}
        className="absolute left-[7vw] top-[52vh] w-[86vw] md:left-[56vw] md:top-[22vh] md:w-[38vw]"
      >
        <h2 className="heading-lg mb-6 text-3xl text-[#111114] md:text-4xl lg:text-5xl">
          BUILD A CAREER THAT LASTS.
        </h2>
        <p className="fade-in mb-8 text-base leading-relaxed text-[#6D6D70] md:text-lg">
          Get salary benchmarks, interview prep, and direct access to hiring
          teams—without the spam.
        </p>
        <button
          onClick={() => navigate('/jobs')}
          className="fade-in btn-primary inline-flex items-center gap-2"
        >
          Explore career tools
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
