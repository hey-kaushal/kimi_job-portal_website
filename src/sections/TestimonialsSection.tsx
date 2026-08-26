import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';
import { testimonials } from '@/store/data';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      gsap.fromTo(
        cardsRef.current?.children || [],
        { y: 80, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F4F4F2] px-[7vw] py-24"
    >
      <h2
        ref={headingRef}
        className="heading-lg mb-16 text-center text-3xl text-[#111114] md:text-4xl lg:text-5xl"
      >
        HIRED. PROMOTED. HAPPY.
      </h2>

      <div
        ref={cardsRef}
        className="grid gap-6 md:grid-cols-3"
      >
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.id}
            className={`rounded-2xl border border-[#111114]/10 bg-white p-6 transition-all hover:border-[#2F8E92]/30 hover:shadow-lg ${
              index === 1 ? 'md:translate-y-6' : ''
            }`}
          >
            <Quote size={24} className="mb-4 text-[#2F8E92]/40" />
            <p className="mb-6 text-base leading-relaxed text-[#111114]">
              "{testimonial.quote}"
            </p>
            <div className="flex items-center gap-3">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-[#111114]">
                  {testimonial.name}
                </p>
                <p className="text-xs text-[#6D6D70]">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
