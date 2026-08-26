import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, Upload, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Load animation
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      loadTl
        .fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.85, y: 40 },
          { opacity: 1, scale: 1, y: 0, duration: 1 }
        )
        .fromTo(
          headlineRef.current?.querySelectorAll('.word') || [],
          { opacity: 0, y: 40, rotate: -2 },
          { opacity: 1, y: 0, rotate: 0, duration: 0.6, stagger: 0.05 },
          '-=0.6'
        )
        .fromTo(
          subheadRef.current,
          { opacity: 0, x: 60 },
          { opacity: 1, x: 0, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.5 },
          '-=0.2'
        )
        .fromTo(
          scrollCueRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.4 },
          '-=0.1'
        );

      // Ambient float for image
      gsap.to(imageRef.current, {
        y: -6,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([imageRef.current, headlineRef.current, subheadRef.current, ctaRef.current], {
              opacity: 1,
              x: 0,
              scale: 1,
            });
          },
        },
      });

      // SETTLE (0% - 70%): hold position
      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          headlineRef.current,
          { x: 0, opacity: 1 },
          { x: '18vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          subheadRef.current,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.72
        )
        .fromTo(
          ctaRef.current,
          { x: 0, opacity: 1 },
          { x: '10vw', opacity: 0, ease: 'power2.in' },
          0.74
        )
        .fromTo(
          imageRef.current,
          { scale: 1, x: 0, opacity: 1 },
          { scale: 0.92, x: '-12vw', opacity: 0.6, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          scrollCueRef.current,
          { opacity: 1 },
          { opacity: 0 },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/jobs?search=${encodeURIComponent(searchQuery)}`);
    } else {
      navigate('/jobs');
    }
  };

  const headlineWords = 'FIND WORK THAT MOVES YOU'.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
    >
      {/* Circle Photo */}
      <div
        ref={imageRef}
        className="absolute left-[10vw] top-[16vh] md:left-[18vw] md:top-[18vh]"
        style={{ width: 'min(34vw, 520px)', height: 'min(34vw, 520px)' }}
      >
        <div className="circle-shadow h-full w-full overflow-hidden rounded-full">
          <img
            src="/images/hero-person.jpg"
            alt="Professional working"
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      {/* Headline Block */}
      <div
        ref={headlineRef}
        className="absolute left-1/2 top-[12vh] w-[85vw] -translate-x-1/2 text-center md:left-[62vw] md:top-[14vh] md:w-[34vw] md:translate-x-0 md:text-left"
      >
        <h1 className="heading-display text-4xl text-[#111114] md:text-5xl lg:text-6xl">
          {headlineWords.map((word, i) => (
            <span key={i} className="word mr-3 inline-block">
              {word}
            </span>
          ))}
        </h1>
      </div>

      {/* Subheadline + Search */}
      <div
        ref={subheadRef}
        className="absolute left-1/2 top-[38vh] w-[90vw] -translate-x-1/2 md:left-[62vw] md:top-[44vh] md:w-[30vw] md:translate-x-0"
      >
        <p className="mb-6 text-base leading-relaxed text-[#6D6D70] md:text-lg">
          Remote, hybrid, and on-site roles across design, engineering, marketing,
          and operations.
        </p>

        <form onSubmit={handleSearch} className="relative mb-6">
          <input
            type="text"
            placeholder="Job title, keyword, or company"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-full border border-[#111114]/15 bg-white py-4 pl-5 pr-14 text-sm text-[#111114] shadow-sm outline-none transition-all focus:border-[#2F8E92]/40 focus:shadow-md"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#2F8E92] p-2.5 text-white transition-all hover:bg-[#267a7d] hover:shadow-lg"
          >
            <Search size={18} />
          </button>
        </form>
      </div>

      {/* CTA Row */}
      <div
        ref={ctaRef}
        className="absolute left-1/2 top-[62vh] w-[90vw] -translate-x-1/2 md:left-[62vw] md:top-[68vh] md:w-auto md:translate-x-0"
      >
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <button
            onClick={() => navigate('/jobs')}
            className="btn-primary w-full sm:w-auto"
          >
            Search Jobs
          </button>
          <button className="btn-secondary flex w-full items-center justify-center gap-2 sm:w-auto">
            <Upload size={16} />
            Upload Resume
          </button>
        </div>

        <p className="mt-5 text-center text-xs text-[#6D6D70] md:text-left">
          Trusted by teams at{' '}
          <span className="font-semibold text-[#111114]">Stripe</span>,{' '}
          <span className="font-semibold text-[#111114]">Notion</span>,{' '}
          <span className="font-semibold text-[#111114]">Figma</span>, and{' '}
          <span className="font-semibold text-[#111114]">Airbnb</span>.
        </p>
      </div>

      {/* Scroll Cue */}
      <div
        ref={scrollCueRef}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-micro text-[#6D6D70]">Scroll to explore</span>
        <ChevronDown size={16} className="animate-bounce text-[#6D6D70]" />
      </div>
    </section>
  );
}
