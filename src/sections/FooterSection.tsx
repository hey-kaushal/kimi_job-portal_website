import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = {
  'For Talent': ['Browse Jobs', 'Salary Tools', 'Career Guide', 'Resume Builder'],
  'For Employers': ['Post a Job', 'Pricing', 'Recruiting Tools', 'Enterprise'],
  Company: ['About', 'Blog', 'Press', 'Contact', 'Privacy', 'Terms'],
};

const socialLinks = [
  { icon: Twitter, href: '#' },
  { icon: Linkedin, href: '#' },
  { icon: Github, href: '#' },
  { icon: Instagram, href: '#' },
];

export default function FooterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={sectionRef}
      className="relative w-full bg-[#0B0B0D] px-[7vw] py-16"
    >
      <div ref={contentRef} className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Logo & Tagline */}
          <div>
            <Link to="/" className="mb-4 inline-block">
              <span className="font-['Space_Grotesk'] text-xl font-bold text-white">
                RecruitPro
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-white/60">
              Hiring, redesigned.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/60 transition-all hover:bg-[#2F8E92] hover:text-white"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-micro text-white/40">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/60 transition-colors hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <p className="text-xs text-white/40">
            © 2026 RecruitPro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
