import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Film, Sparkles, Layers, Sliders } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const About = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A]">
      {/* Decorative ambient background glow */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#8B5CF6]/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#38BDF8]/6 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-medium">About Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
            Crafting Emotion Through <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Every Frame</span>
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Portrait & Stats */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#29243A] bg-[#111827] aspect-[4/5] shadow-xl">
              {imgError ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#111827]">
                  <Film className="w-12 h-12 text-[#8B5CF6] mb-3" />
                  <span className="text-sm font-semibold text-[#F8FAFC]">{siteConfig.fullName}</span>
                  <span className="text-xs text-[#A1A1AA] mt-1">{siteConfig.professionalTitle}</span>
                </div>
              ) : (
                <img
                  src={siteConfig.profilePhoto}
                  alt={`${siteConfig.fullName} - Video Editor`}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center filter grayscale-[15%] hover:grayscale-0 transition-all duration-500"
                  loading="lazy"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B12] via-transparent to-transparent opacity-90 pointer-events-none" />
              
              {/* Overlay Signature Box */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#111827]/90 backdrop-blur-md border border-[#29243A]">
                <div className="text-lg font-display font-bold text-[#F8FAFC]">{siteConfig.fullName}</div>
                <div className="text-xs text-[#38BDF8] font-mono tracking-wide mt-0.5">{siteConfig.professionalTitle}</div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio, Philosophy & Workflow */}
          <div className="lg:col-span-7 flex flex-col space-y-8">
            <div className="space-y-4">
              <p className="text-lg sm:text-xl text-gray-200 leading-relaxed font-normal">
                {siteConfig.aboutBio}
              </p>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                Video editing isn't just about splicing cuts together; it's the invisible rhythm that keeps human eyes locked on screen. Whether it's high-octane 9:16 reels engineered for algorithmic retention, or long-form documentary films requiring emotional depth, I approach each timeline as an artistic canvas.
              </p>
            </div>

            {/* Editing Workflow Timeline */}
            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-mono uppercase tracking-widest text-[#A1A1AA] font-semibold flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#8B5CF6]" />
                <span>Creative Workflow & Process</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siteConfig.workflowSteps.map((step) => (
                  <div 
                    key={step.number}
                    className="p-4 rounded-xl bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6]/50 transition-colors group"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-[#38BDF8] bg-[#38BDF8]/10 px-2 py-0.5 rounded">
                        {step.number}
                      </span>
                      <h4 className="text-sm font-semibold text-[#F8FAFC] group-hover:text-[#8B5CF6] transition-colors">
                        {step.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#A1A1AA] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* About CTA */}
            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#8B5CF6] hover:text-[#A78BFA] group"
              >
                <span>Ready to elevate your visual identity? Let's collaborate</span>
                <ArrowUpRight className="w-4 h-4 text-[#38BDF8] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
