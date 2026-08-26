import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Menu, X, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  }, [location]);

  const scrollToSection = (sectionId: string) => {
    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const showNav = !isHomePage || isScrolled;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          showNav
            ? 'bg-[#F4F4F2]/90 backdrop-blur-md border-b border-[#111114]/10'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-['Space_Grotesk'] text-xl font-bold tracking-tight text-[#111114]">
              RecruitPro
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            <button
              onClick={() => scrollToSection('jobs')}
              className="text-sm font-medium text-[#111114] transition-colors hover:text-[#2F8E92]"
            >
              Jobs
            </button>
            <button
              onClick={() => scrollToSection('categories')}
              className="text-sm font-medium text-[#111114] transition-colors hover:text-[#2F8E92]"
            >
              Companies
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="text-sm font-medium text-[#111114] transition-colors hover:text-[#2F8E92]"
            >
              Salaries
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-medium text-[#111114] transition-colors hover:text-[#2F8E92]"
            >
              Career Guide
            </button>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <button
              onClick={() => navigate('/jobs')}
              className="rounded-full p-2 text-[#111114] transition-colors hover:bg-[#111114]/5"
            >
              <Search size={18} />
            </button>

            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 rounded-full border border-[#111114]/20 px-4 py-2 text-sm font-medium text-[#111114] transition-all hover:border-[#2F8E92] hover:text-[#2F8E92]"
                >
                  <User size={16} />
                  <span className="max-w-[100px] truncate">{user?.name}</span>
                </button>

                {isProfileOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 rounded-xl border border-[#111114]/10 bg-white py-2 shadow-xl">
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-[#111114] transition-colors hover:bg-[#F4F4F2]"
                    >
                      <LayoutDashboard size={16} />
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2 px-4 py-2 text-sm text-[#111114] transition-colors hover:bg-[#F4F4F2]"
                    >
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="rounded-full border border-[#111114]/20 px-4 py-2 text-sm font-medium text-[#111114] transition-all hover:border-[#2F8E92] hover:text-[#2F8E92]"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="rounded-full p-2 text-[#111114] md:hidden"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="border-t border-[#111114]/10 bg-[#F4F4F2]/95 backdrop-blur-md md:hidden">
            <div className="flex flex-col gap-2 px-6 py-4">
              <button
                onClick={() => scrollToSection('jobs')}
                className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#111114] transition-colors hover:bg-[#111114]/5"
              >
                Jobs
              </button>
              <button
                onClick={() => scrollToSection('categories')}
                className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#111114] transition-colors hover:bg-[#111114]/5"
              >
                Companies
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#111114] transition-colors hover:bg-[#111114]/5"
              >
                Salaries
              </button>
              <button
                onClick={() => scrollToSection('how-it-works')}
                className="rounded-lg px-4 py-3 text-left text-sm font-medium text-[#111114] transition-colors hover:bg-[#111114]/5"
              >
                Career Guide
              </button>
              <div className="my-2 border-t border-[#111114]/10" />
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-[#111114] transition-colors hover:bg-[#111114]/5"
                  >
                    <LayoutDashboard size={16} />
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                    className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-[#111114] transition-colors hover:bg-[#111114]/5"
                  >
                    <LogOut size={16} />
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="rounded-lg px-4 py-3 text-center text-sm font-medium text-[#2F8E92] transition-colors hover:bg-[#2F8E92]/5"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
