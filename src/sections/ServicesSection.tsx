import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Brain, Send, BarChart3 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Brain,
    title: 'Smart Matching',
    description: 'See roles ranked by fit, not by ad spend.',
  },
  {
    icon: Send,
    title: 'Direct Applications',
    description: 'Apply once, track everything, follow up fast.',
  },
  {
    icon: BarChart3,
    title: 'Hiring Insights',
    description: 'Salary data, market trends, and interview benchmarks.',
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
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
          headlineRef.current,
          { x: '-55vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          itemsRef.current?.children || [],
          { x: '50vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.08, ease: 'none' },
          0.12
        );

      // EXIT (70% - 100%)
      scrollTl
        .to(headlineRef.current, { x: '-16vw', opacity: 0, ease: 'power2.in' }, 0.75)
        .to(itemsRef.current?.children || [], { x: '18vw', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
    >
      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[7vw] top-[14vh] w-[86vw] md:top-[16vh] md:w-[40vw]"
      >
        <h2 className="heading-lg mb-4 text-3xl text-[#111114] md:text-4xl lg:text-5xl">
          RECRUITPRO SERVICES
        </h2>
        <p className="text-base leading-relaxed text-[#6D6D70] md:text-lg">
          A simple stack designed to get you hired—or help you hire.
        </p>
      </div>

      {/* Right Services List */}
      <div
        ref={itemsRef}
        className="absolute left-[7vw] top-[36vh] flex w-[86vw] flex-col gap-5 md:left-[56vw] md:top-[22vh] md:w-[36vw]"
      >
        {services.map((service) => (
          <div
            key={service.title}
            className="flex items-start gap-4 rounded-2xl border border-[#111114]/10 bg-white p-5 transition-all hover:border-[#2F8E92]/30 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2F8E92]/10">
              <service.icon size={22} className="text-[#2F8E92]" />
            </div>
            <div>
              <h3 className="mb-1 text-base font-semibold text-[#111114]">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#6D6D70]">
                {service.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
