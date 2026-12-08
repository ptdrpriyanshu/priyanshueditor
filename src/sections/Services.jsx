import React from 'react';
import { Smartphone, Film, Briefcase, Calendar, Sparkles, ArrowRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

// Map icon names from siteConfig to Lucide icon components
const iconMap = {
  Smartphone: Smartphone,
  Film: Film,
  Briefcase: Briefcase,
  Calendar: Calendar,
  Sparkles: Sparkles,
};

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#8B5CF6]/8 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#38BDF8]/6 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-medium">Services</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight mb-4">
            Specialized Video Production & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Post-Processing</span>
          </h2>
          <p className="text-[#A1A1AA] text-base sm:text-lg">
            High-caliber video editing tailored for viral growth, brand authority, and unforgettable cinematic storytelling.
          </p>
        </div>

        {/* Services Grid - Single Horizontal Row on Desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {siteConfig.services.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Film;
            return (
              <div
                key={service.id || index}
                className="group relative p-6 rounded-2xl bg-gradient-to-b from-[#151B2E] to-[#111827] border border-[#29243A] hover:border-[#8B5CF6]/80 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#8B5CF6]/15 transform hover:-translate-y-1.5 overflow-hidden"
              >
                {/* Top glow accent line */}
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#8B5CF6]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div>
                  <div className="flex items-center justify-between mb-5">
                    {/* Service Icon */}
                    <div className="w-12 h-12 rounded-xl bg-[#0B0B12] border border-[#29243A] flex items-center justify-center text-[#8B5CF6] group-hover:scale-110 group-hover:border-[#8B5CF6]/60 group-hover:bg-[#8B5CF6]/15 group-hover:text-[#38BDF8] transition-all duration-300 shadow-inner">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-500 group-hover:text-[#38BDF8] transition-colors">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-display font-bold text-[#F8FAFC] mb-2.5 group-hover:text-[#8B5CF6] transition-colors leading-snug">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-[#A1A1AA] leading-relaxed mb-5 font-normal">
                    {service.description}
                  </p>
                </div>

                {/* Working CTA to Contact */}
                <div className="pt-4 border-t border-[#29243A]/80">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-gray-300 group-hover:text-[#38BDF8] transition-colors"
                  >
                    <span>{service.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
