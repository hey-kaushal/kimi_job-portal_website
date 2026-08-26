import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Building2 } from 'lucide-react';
import { jobs } from '@/store/data';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const categories = ['All', 'Design', 'Engineering', 'Marketing', 'Operations', 'Sales'];

export default function JobListingsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const navigate = useNavigate();

  const filteredJobs = activeCategory === 'All' 
    ? jobs.slice(0, 3) 
    : jobs.filter(j => j.category === activeCategory).slice(0, 3);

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
          { x: '-50vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          dividerRef.current,
          { scaleY: 0 },
          { scaleY: 1, ease: 'none' },
          0.05
        )
        .fromTo(
          pillsRef.current,
          { y: -40, opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        )
        .fromTo(
          cardsRef.current?.children || [],
          { x: '40vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.06, ease: 'none' },
          0.12
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .to(headlineRef.current, { x: '-18vw', opacity: 0, ease: 'power2.in' }, 0.7)
        .to(dividerRef.current, { scaleY: 0, opacity: 0.3, ease: 'power2.in' }, 0.8)
        .to(pillsRef.current, { y: -20, opacity: 0, ease: 'power2.in' }, 0.75)
        .to(cardsRef.current, { x: '18vw', opacity: 0, ease: 'power2.in' }, 0.7);
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="jobs"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
    >
      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[7vw] top-[14vh] w-[85vw] md:w-[34vw]"
      >
        <h2 className="heading-lg mb-4 text-3xl text-[#111114] md:text-4xl lg:text-5xl">
          FRESH LISTINGS. REAL OPPORTUNITIES.
        </h2>
        <p className="text-base leading-relaxed text-[#6D6D70] md:text-lg">
          Filter by industry, location, and experience—then apply in minutes.
        </p>
      </div>

      {/* Divider */}
      <div
        ref={dividerRef}
        className="absolute left-1/2 top-[12vh] hidden h-[76vh] w-px origin-top bg-[#111114]/14 md:block"
        style={{ transform: 'translateX(-50%)' }}
      />

      {/* Right Column */}
      <div className="absolute left-[7vw] top-[32vh] w-[86vw] md:left-[56vw] md:top-[16vh] md:w-[36vw]">
        {/* Pills */}
        <div ref={pillsRef} className="mb-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={activeCategory === cat ? 'pill-active' : 'pill-outline'}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="flex flex-col gap-3">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => navigate(`/jobs/${job.id}`)}
              className="card-job cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="mb-1 text-base font-semibold text-[#111114]">
                    {job.title}
                  </h3>
                  <div className="flex items-center gap-3 text-sm text-[#6D6D70]">
                    <span className="flex items-center gap-1">
                      <Building2 size={14} />
                      {job.company}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {job.location}
                    </span>
                  </div>
                </div>
                <span className="rounded-full bg-[#2F8E92]/10 px-3 py-1 text-xs font-medium text-[#2F8E92]">
                  {job.type}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-medium text-[#111114]">{job.salary}</span>
                <span className="text-xs text-[#6D6D70]">{job.postedAt}</span>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/jobs')}
          className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#2F8E92] transition-colors hover:text-[#267a7d]"
        >
          Browse all jobs
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
