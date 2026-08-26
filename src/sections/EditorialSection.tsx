import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Ambient float for image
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
          textRef.current?.querySelector('h2') || [],
          { x: '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          textRef.current?.querySelector('p') || [],
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.08
        )
        .fromTo(
          imageRef.current,
          { x: '60vw', scale: 0.85, opacity: 0 },
          { x: 0, scale: 1, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          captionRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, ease: 'none' },
          0.15
        );

      // EXIT (70% - 100%)
      scrollTl
        .to(textRef.current?.querySelector('h2') || [], { x: '-18vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .to(textRef.current?.querySelector('p') || [], { y: -20, opacity: 0, ease: 'power2.in' }, 0.75)
        .to(imageRef.current, { x: '22vw', scale: 0.95, opacity: 0, ease: 'power2.in' }, 0.7)
        .to(captionRef.current, { opacity: 0, ease: 'power2.in' }, 0.8);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
    >
      {/* Left Text */}
      <div
        ref={textRef}
        className="absolute left-[7vw] top-[14vh] w-[86vw] md:top-[18vh] md:w-[40vw]"
      >
        <h2 className="heading-lg mb-6 text-3xl text-[#111114] md:text-4xl lg:text-5xl">
          WORK IS CHANGING. SO IS THE WAY YOU FIND IT.
        </h2>
        <p className="text-base leading-relaxed text-[#6D6D70] md:text-lg">
          RecruitPro cuts the noise. Verified postings, transparent timelines,
          and a network that actually responds.
        </p>
      </div>

      {/* Right Circle Photo */}
      <div
        ref={imageRef}
        className="absolute left-[7vw] top-[48vh] md:left-[58vw] md:top-[18vh]"
        style={{ width: 'min(34vw, 420px)', height: 'min(34vw, 420px)' }}
      >
        <div className="circle-shadow h-full w-full overflow-hidden rounded-full">
          <img
            src="/images/workspace.jpg"
            alt="Creative workspace"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Caption */}
      <p
        ref={captionRef}
        className="absolute left-[7vw] top-[82vh] w-[86vw] text-sm leading-relaxed text-[#6D6D70] md:left-[58vw] md:top-[66vh] md:w-[34vw]"
      >
        We're building a hiring culture rooted in respect—for your time, your
        goals, and your next chapter.
      </p>
    </section>
  );
}
