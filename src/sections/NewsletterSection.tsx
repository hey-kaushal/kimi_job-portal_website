import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bell } from 'lucide-react';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

export default function NewsletterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textRef.current,
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        formRef.current,
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('You\'re subscribed! Check your inbox for confirmation.');
      setEmail('');
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#F4F4F2] px-[7vw] py-24"
    >
      <div className="flex flex-col items-center gap-12 md:flex-row md:items-start">
        {/* Left Text */}
        <div ref={textRef} className="w-full md:w-[40vw]">
          <h2 className="heading-lg mb-4 text-3xl text-[#111114] md:text-4xl">
            NEVER MISS THE RIGHT ROLE.
          </h2>
          <p className="text-base leading-relaxed text-[#6D6D70] md:text-lg">
            Get weekly alerts tailored to your skills—and unsubscribe anytime.
          </p>
        </div>

        {/* Right Form */}
        <div
          ref={formRef}
          className="w-full rounded-2xl border border-[#111114]/10 bg-white p-6 md:w-[36vw]"
        >
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#2F8E92]/10">
            <Bell size={22} className="text-[#2F8E92]" />
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-full border border-[#111114]/15 bg-[#F4F4F2] px-5 py-3 text-sm text-[#111114] outline-none transition-all focus:border-[#2F8E92]/40"
              required
            />
            <button type="submit" className="btn-primary w-full">
              Get Alerts
            </button>
          </form>
          <p className="mt-4 text-xs text-[#6D6D70]">
            No spam. Unsubscribe in one click.
          </p>
        </div>
      </div>
    </section>
  );
}
