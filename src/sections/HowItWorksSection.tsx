import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Search, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: '01',
    icon: Target,
    title: 'Set your goals',
    description: 'Tell us what you do, where you want to go, and how you like to work.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Explore vetted roles',
    description: 'Browse postings with verified timelines and transparent requirements.',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Apply with confidence',
    description: 'Track your application, prep for interviews, and land the offer.',
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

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
      id="how-it-works"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#F4F4F2]"
    >
      {/* Left Headline */}
      <div
        ref={headlineRef}
        className="absolute left-[7vw] top-[14vh] w-[86vw] md:top-[16vh] md:w-[40vw]"
      >
        <h2 className="heading-lg mb-4 text-3xl text-[#111114] md:text-4xl lg:text-5xl">
          HOW IT WORKS
        </h2>
        <p className="text-base leading-relaxed text-[#6D6D70] md:text-lg">
          No jargon. No black holes. Just a clear path to your next move.
        </p>
      </div>

      {/* Right Steps */}
      <div
        ref={itemsRef}
        className="absolute left-[7vw] top-[36vh] flex w-[86vw] flex-col gap-5 md:left-[56vw] md:top-[22vh] md:w-[36vw]"
      >
        {steps.map((step) => (
          <div
            key={step.number}
            className="flex items-start gap-4 rounded-2xl border border-[#111114]/10 bg-white p-5 transition-all hover:border-[#2F8E92]/30 hover:shadow-lg"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2F8E92]/10">
              <step.icon size={22} className="text-[#2F8E92]" />
            </div>
            <div>
              <div className="text-micro mb-1 text-[#2F8E92]">{step.number}</div>
              <h3 className="mb-1 text-base font-semibold text-[#111114]">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#6D6D70]">
                {step.description}
              </p>
            </div>
          </div>
        ))}

        <button
          onClick={() => navigate('/register')}
          className="btn-primary mt-2 inline-flex w-fit items-center gap-2"
        >
          Create your profile
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
