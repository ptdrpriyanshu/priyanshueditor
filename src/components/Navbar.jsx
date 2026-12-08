import React, { useState, useEffect } from 'react';
import { Menu, X, Play, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const Navbar = ({ activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'glass-nav py-3 shadow-2xl shadow-black/80' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Brand / Minimal Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleNavClick(e, '#home')}
          className="group flex items-center gap-2 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50 rounded-lg p-1"
          aria-label="Back to top"
        >
          <div className="w-9 h-9 rounded-lg bg-[#111827] border border-[#29243A] flex items-center justify-center group-hover:border-[#8B5CF6] transition-colors shadow-inner">
            <span className="font-display font-black text-lg text-[#8B5CF6]">
              {siteConfig.brandName.charAt(0)}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black tracking-wider text-[#F8FAFC] text-base leading-none group-hover:text-[#8B5CF6] transition-colors">
              {siteConfig.brandName}
            </span>
            <span className="text-[10px] text-[#A1A1AA] tracking-widest font-mono uppercase mt-0.5">
              {siteConfig.brandTagline}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2 bg-[#111827]/80 border border-[#29243A] px-4 py-1.5 rounded-full backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`text-xs lg:text-sm font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 relative ${
                  isActive 
                    ? 'text-white font-semibold bg-[#8B5CF6] shadow-lg shadow-[#8B5CF6]/25' 
                    : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/5'
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/admin/login"
            className="text-xs font-mono text-[#A1A1AA] hover:text-[#38BDF8] px-3 py-1.5 rounded-full border border-[#29243A] hover:border-[#8B5CF6]/40 transition-colors"
            title="Admin Login & Portfolio Manager"
          >
            <span>Admin</span>
          </a>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full border border-[#8B5CF6] text-[#F8FAFC] bg-[#8B5CF6]/10 hover:bg-[#8B5CF6] hover:text-white transition-all duration-300 shadow-sm hover:shadow-[#8B5CF6]/30 group"
          >
            <span>Let's Talk</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8] group-hover:text-white group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-[#111827] border border-[#29243A] text-[#A1A1AA] hover:text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-[#8B5CF6]" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav border-t border-[#29243A] px-6 py-6 animate-fadeIn">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`text-sm font-medium px-4 py-2.5 rounded-lg transition-colors flex items-center justify-between ${
                    isActive 
                      ? 'bg-[#8B5CF6] text-white font-semibold' 
                      : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-[#111827]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && <div className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]"></div>}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="mt-4 text-center text-sm font-semibold py-2.5 rounded-lg bg-[#8B5CF6] text-white hover:bg-[#7C3AED] transition-colors shadow-lg shadow-[#8B5CF6]/25"
            >
              Hire Me / Let's Talk
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
