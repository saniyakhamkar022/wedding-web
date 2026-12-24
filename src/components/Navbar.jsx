import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Heart,
  Sparkles,
  Landmark,
  Images,
  Mail,
  Menu,
  X,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { CoupleMonogram } from './RoyalOrnaments';

const navLinks = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'our-story', label: 'Our Story', icon: Heart },
  { id: 'ceremony', label: 'Ceremony', icon: Sparkles },
  { id: 'traditions', label: 'Traditions', icon: Landmark },
  { id: 'gallery', label: 'Gallery', icon: Images },
  { id: 'rsvp', label: 'RSVP', icon: Mail },
];

export function Navbar({ isMuted, onToggleMute }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);

      // Highlight active section cleanly
      const scrollPos = window.scrollY + 140;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D4AF65]/40 bg-[#FFF4DF]/95 shadow-[0_8px_30px_-14px_rgba(74,19,30,0.28)] backdrop-blur-md'
          : 'bg-[#FFF4DF]/75 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        {/* Monogram Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center gap-2 transition hover:opacity-85"
          aria-label="Sharvil and Sayli Home"
        >
          <CoupleMonogram className="h-11 w-14 sm:h-12 sm:w-16" color="#641D2B" accent="#B08B42" />
        </a>

        {/* Desktop Horizontal Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {navLinks.map(({ id, label, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(id);
                }}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-medium tracking-wide transition ${
                  isActive
                    ? 'bg-[#641D2B] text-[#FFF4DF] shadow-sm'
                    : 'text-[#521A26] hover:bg-[#D4AF65]/20 hover:text-[#641D2B]'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${isActive ? 'text-[#F1D899]' : 'text-[#812839]'}`}
                />
                <span>{label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Blessing + Sound + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span className="hidden font-[var(--font-marathi)] text-sm font-medium text-[#641D2B] xl:inline">
            {eventConfig.couple.blessingMarathi}
          </span>

          <button
            type="button"
            onClick={onToggleMute}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4AF65]/60 bg-[#FFF9EF] text-[#641D2B] transition hover:bg-[#D4AF65]/20"
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            title={isMuted ? 'Play Music' : 'Mute Music'}
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4AF65]/60 bg-[#FFF9EF] text-[#641D2B] transition hover:bg-[#D4AF65]/20 lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#D4AF65]/40 bg-[#FFF9EF]/98 shadow-lg lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <p className="mb-2 text-center font-[var(--font-marathi)] text-sm text-[#641D2B]">
                {eventConfig.couple.blessingMarathi}
              </p>
              {navLinks.map(({ id, label, icon: Icon }) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(id);
                    }}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#641D2B] text-[#FFF4DF]'
                        : 'text-[#521A26] hover:bg-[#D4AF65]/20'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-[#F1D899]' : 'text-[#812839]'}`} />
                    <span>{label}</span>
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
