import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SocialLinks from './SocialLinks';

const Navbar = ({ theme, onToggleTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'work', 'skills', 'experience', 'about', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Capabilities', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[var(--nav-bg)] border-b border-[var(--line)] backdrop-blur-xl transition-colors duration-200">
      <div className="max-w-[1160px] mx-auto px-6 h-18 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          className="flex items-center gap-2.5 font-display font-extrabold text-sm tracking-tight text-[var(--text)] group"
          aria-label="Vikram home"
        >
          <span className="brand-mark w-8.5 h-8.5 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white flex items-center justify-center text-xs font-bold shadow-md shadow-violet-600/25">
            {personalInfo.initials}
          </span>
          <span className="font-mono text-xs tracking-wider">
            {personalInfo.brandName}
            <span className="text-[var(--accent)] font-bold">{personalInfo.brandExt}</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-sans text-sm font-medium text-[var(--muted)]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`transition-colors py-1 hover:text-[var(--text)] ${activeSection === link.id
                  ? 'text-[var(--text)] font-bold border-b-2 border-[var(--accent)] pb-0.5'
                  : ''
                }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {/* Direct Recruiter Social Icons (GitHub, LinkedIn, Email) */}
          <SocialLinks className="hidden md:flex items-center gap-0.5" iconSize={17} />
          <span className="hidden md:block h-4 w-px bg-[var(--line)] mx-0.5" aria-hidden="true" />

          {/* Theme Toggle Button */}
          <button
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] flex items-center justify-center hover:border-[var(--accent)] transition-all cursor-pointer"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title="Toggle theme"
          >
            {theme === 'dark' ? (
              /* Sun Icon */
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
            ) : (
              /* Moon Icon */
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.5 8.5 0 1 0 20.5 14.2Z" />
              </svg>
            )}
          </button>

          {/* Let's talk CTA button */}
          <a
            href="#contact"
            className="group hidden sm:inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full border border-[var(--line)] bg-[var(--text)] text-[var(--bg)] font-bold text-xs hover:bg-[#6d4bd1] hover:border-[#6d4bd1] dark:hover:bg-violet-600 dark:hover:border-violet-500 hover:text-white transition-all transform hover:-translate-y-0.5 cursor-pointer shadow-sm"
          >
            <span>Let's talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-10 h-10 rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] flex items-center justify-center text-lg hover:border-[var(--accent)] cursor-pointer"
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[var(--line)] bg-[var(--surface)] px-6 py-5 flex flex-col gap-4 font-mono text-xs uppercase tracking-wider animate-in slide-in-from-top-2 duration-150">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="py-1 text-[var(--muted)] hover:text-[var(--text)] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-[var(--line)] flex items-center justify-between gap-3">
            <SocialLinks
              className="flex items-center gap-1"
              iconSize={18}
              onLinkClick={() => setMobileMenuOpen(false)}
            />
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--text)] text-[var(--bg)] font-sans font-bold text-xs tracking-normal normal-case"
            >
              <span>Let's talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
