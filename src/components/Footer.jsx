import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { InstagramIcon, YoutubeIcon, LinkedinIcon } from './SocialIcons';
import { siteConfig } from '../config/siteConfig';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Testimonial', href: '#testimonial' },
    { name: 'Tools', href: '#tools' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0B0B12] border-t border-[#29243A] pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Top Row: Brand & Back to top */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-[#29243A]">
          
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-[#111827] border border-[#29243A] flex items-center justify-center">
                <span className="font-display font-black text-[#8B5CF6] text-base">
                  {siteConfig.brandName.charAt(0)}
                </span>
              </div>
              <span className="font-display font-black tracking-wider text-[#F8FAFC] text-lg">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="text-xs text-[#A1A1AA] max-w-sm">
              {siteConfig.heroIntroduction}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#8B5CF6] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-[#111827] border border-[#29243A] text-xs font-semibold text-gray-300 hover:text-[#38BDF8] hover:border-[#8B5CF6]/50 transition-all cursor-pointer shadow-sm"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#8B5CF6] group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Bottom Row: Copyright & Socials */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; {currentYear} {siteConfig.fullName}. All rights reserved. Built with precision & cinematic craft.
          </div>

          <div className="flex items-center gap-4">
            {siteConfig.contact.instagramUrl && (
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#8B5CF6] transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            )}
            {siteConfig.contact.youtubeUrl && (
              <a
                href={siteConfig.contact.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#8B5CF6] transition-colors"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            )}
            {siteConfig.contact.linkedinUrl && (
              <a
                href={siteConfig.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#8B5CF6] transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

      </div>
    </footer>
  );
};
