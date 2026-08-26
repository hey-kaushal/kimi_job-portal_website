import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { categories } from '@/store/data';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function CategoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        gridRef.current?.children || [],
        { y: 60, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.5,
          stagger: 0.06,
          scrollTrigger: {
            trigger: gridRef.current,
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
      id="categories"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F4F4F2] px-[7vw] py-24"
    >
      <h2
        ref={headingRef}
        className="heading-lg mb-12 text-3xl text-[#111114] md:text-4xl"
      >
        BROWSE BY CATEGORY
      </h2>

      <div
        ref={gridRef}
        className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6"
      >
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => navigate(`/jobs?category=${category.id}`)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-[#111114]/10 bg-white transition-all hover:border-[#2F8E92]/30 hover:shadow-lg"
          >
            <div className="aspect-square overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h3 className="mb-1 text-base font-semibold text-[#111114]">
                {category.name}
              </h3>
              <p className="text-sm text-[#6D6D70]">
                {category.count} open roles
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
