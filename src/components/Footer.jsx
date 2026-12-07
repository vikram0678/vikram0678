import React from 'react';
import { personalInfo } from '../data/portfolioData';
import SocialLinks from './SocialLinks';

const Footer = () => {
  return (
    <footer className="border-t border-[var(--line)] py-8 px-6 text-xs text-[var(--muted)]">
      <div className="max-w-[1160px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 font-sans">
        <div className="font-medium">
          &copy; {new Date().getFullYear()} {personalInfo.name}. Built with intent.
        </div>

        <SocialLinks className="flex items-center gap-1.5" iconSize={18} />
      </div>
    </footer>
  );
};

export default Footer;
