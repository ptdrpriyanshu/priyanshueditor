import React from 'react';
import { Video, Film, Palette, Volume2, Sparkles, Share2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const skillIcons = {
  "Video Editing": Video,
  "Cinematic Storytelling": Film,
  "Color Grading": Palette,
  "Sound Design": Volume2,
  "Motion Graphics": Sparkles,
  "Social Media Content": Share2
};

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-medium">Core Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
            Technical & Artistic <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Skillset</span>
          </h2>
          <p className="text-[#A1A1AA] text-base mt-2 max-w-2xl">
            A balanced synthesis of technical precision and creative instincts across industry-standard editing software.
          </p>
        </div>

        {/* Skills Cards Grid - Single Straight Horizontal Line on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {siteConfig.skills.map((skill) => {
            const Icon = skillIcons[skill.name] || Video;
            return (
              <div 
                key={skill.name}
                className="p-4 rounded-2xl bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6]/50 transition-all duration-300 group hover:shadow-lg hover:shadow-[#8B5CF6]/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-9 h-9 rounded-lg bg-[#0B0B12] border border-[#29243A] flex items-center justify-center text-[#8B5CF6] group-hover:scale-105 group-hover:bg-[#8B5CF6]/15 group-hover:text-[#38BDF8] transition-all shadow-inner">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#0B0B12] border border-[#29243A] text-[#A1A1AA] group-hover:text-[#38BDF8] transition-colors">
                      {skill.level}
                    </span>
                  </div>

                  <h3 className="text-sm font-display font-bold text-[#F8FAFC] mb-1.5 group-hover:text-[#8B5CF6] transition-colors leading-snug">
                    {skill.name}
                  </h3>

                  <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
                    {skill.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Editing Software Badges Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-[#111827]/70 border border-[#29243A] flex flex-wrap items-center justify-between gap-6 backdrop-blur-sm">
          <div className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
            Primary Post-Production Tools:
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {['Premiere Pro', 'After Effects', 'DaVinci Resolve Studio', 'CapCut Pro', 'Audition', 'Cinema 4D'].map((tool) => (
              <span key={tool} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#0B0B12] border border-[#29243A] text-gray-200 hover:border-[#8B5CF6]/40 hover:text-[#38BDF8] transition-colors">
                {tool}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
