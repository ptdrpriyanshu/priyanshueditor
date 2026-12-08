import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Sparkles, Film, Video, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const Hero = () => {
  const [imgError, setImgError] = useState(false);

  const scrollToContact = (e) => {
    e.preventDefault();
    const contactSec = document.querySelector('#contact');
    if (contactSec) {
      contactSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPortfolio = (e) => {
    e.preventDefault();
    const portSec = document.querySelector('#portfolio');
    if (portSec) {
      portSec.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-28 pb-16 md:py-0 flex items-center justify-center overflow-hidden bg-[#0B0B12]"
    >
      {/* Background Cinematic Atmosphere & Lighting */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#8B5CF6]/12 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#38BDF8]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[550px] h-[550px] bg-[#8B5CF6]/8 rounded-full blur-[160px] pointer-events-none" />
      
      {/* Subtle grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.025] pointer-events-none" 
        style={{ backgroundImage: `radial-gradient(#8B5CF6 1px, transparent 1px)`, backgroundSize: '32px 32px' }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-80px)] py-12">
          
          {/* Left Column: Headline, Bio, and CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left"
          >
            {/* Small Greeting Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111827] border border-[#29243A] w-fit shadow-inner">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#38BDF8] font-semibold">
                {siteConfig.greeting}
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl xl:text-7xl font-display font-extrabold tracking-tight leading-[1.08] text-[#F8FAFC]">
                I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#38BDF8]">{siteConfig.fullName}</span>
              </h1>
              <div className="text-2xl sm:text-3xl xl:text-4xl font-display font-bold text-gray-300 tracking-tight flex items-center gap-3">
                <span>{siteConfig.professionalTitle}</span>
              </div>
            </div>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-[#A1A1AA] max-w-2xl leading-relaxed font-normal">
              {siteConfig.heroIntroduction}
            </p>

            {/* Two Prominent CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                href="#contact"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#8B5CF6] text-white font-semibold text-sm hover:bg-[#7C3AED] transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-[#8B5CF6]/30 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                id="hero-hire-me-btn"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              <a
                href="#portfolio"
                onClick={scrollToPortfolio}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111827] border border-[#29243A] text-[#F8FAFC] font-medium text-sm hover:border-[#8B5CF6] hover:text-[#8B5CF6] transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/50"
                id="hero-contact-me-btn"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#38BDF8]" />
                <span>View Showreel</span>
              </a>
            </div>

            {/* Micro Highlights / Trust Indicators */}
            <div className="pt-6 border-t border-[#29243A]/80 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <div className="text-xl sm:text-2xl font-bold font-display text-[#F8FAFC]">4K / 60fps</div>
                <div className="text-xs text-[#A1A1AA]">High Fidelity</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-display text-[#38BDF8]">9:16 & 16:9</div>
                <div className="text-xs text-[#A1A1AA]">Multi-Platform</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-display text-[#F8FAFC]">24-48h</div>
                <div className="text-xs text-[#A1A1AA]">Fast Turnaround</div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Portrait with Cinematic Framing */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Cinematic Background Glow Behind Frame */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#8B5CF6]/25 via-[#38BDF8]/15 to-transparent rounded-3xl blur-2xl opacity-70"></div>

            {/* Portrait Frame */}
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-2xl overflow-hidden bg-[#111827] border-2 border-[#29243A] shadow-2xl group">
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#111827]">
                  <div className="w-16 h-16 rounded-2xl bg-[#0B0B12] border border-[#29243A] flex items-center justify-center text-[#8B5CF6] mb-4">
                    <Film className="w-8 h-8 text-[#38BDF8]" />
                  </div>
                  <h4 className="text-base font-bold text-[#F8FAFC] mb-1">Portrait Placeholder</h4>
                  <p className="text-xs text-[#A1A1AA] max-w-xs leading-relaxed">
                    Place your photo at <code className="text-[#38BDF8] bg-[#0B0B12] px-1.5 py-0.5 rounded">public/images/profile.jpg</code> to display your actual portrait.
                  </p>
                </div>
              ) : (
                <img
                  src={siteConfig.profilePhoto}
                  alt={`${siteConfig.fullName} - ${siteConfig.professionalTitle}`}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
              )}

              {/* Natural Dark Blend Gradient (preserving facial skin tone) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B12] via-transparent to-transparent opacity-75 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-transparent to-black/25 pointer-events-none" />

              {/* Floating Badge - Video Editor Status */}
              <div className="absolute bottom-5 left-5 right-5 p-3.5 rounded-xl bg-[#111827]/90 backdrop-blur-md border border-[#29243A] flex items-center justify-between shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center text-[#8B5CF6]">
                    <Film className="w-4 h-4 text-[#8B5CF6]" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#F8FAFC] tracking-wide">Available for Projects</div>
                    <div className="text-[11px] text-[#38BDF8] flex items-center gap-1.5 font-mono">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] animate-ping" />
                      Accepting New Clients
                    </div>
                  </div>
                </div>

                <a 
                  href="#contact" 
                  onClick={scrollToContact}
                  className="p-2 rounded-lg bg-[#8B5CF6] text-white hover:bg-[#7C3AED] transition-colors"
                  aria-label="Direct message"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
