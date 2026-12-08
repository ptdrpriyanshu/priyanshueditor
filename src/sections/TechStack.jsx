import React from 'react';
import { Cpu, Sparkles } from 'lucide-react';

const technologies = [
  {
    name: 'CapCut',
    category: 'Reels & Velocity Edits',
    description: 'High-retention 9:16 vertical cuts, dynamic captions, beat sync, and trending effects.',
    accent: 'from-white/20 to-gray-400/10',
    borderHover: 'hover:border-white/50',
    logo: (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
        <rect width="36" height="36" rx="9" fill="#0B0B12" />
        <path
          d="M11 12.5L25 18L11 23.5V20L17.5 18L11 16V12.5Z"
          fill="#F8FAFC"
        />
        <path
          d="M25 12.5L11 18L25 23.5"
          stroke="#38BDF8"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Premiere Pro',
    category: 'Cinematic Editing',
    description: 'Industry-standard multi-cam timelines, narrative pacing, Lumetri color, and 4K mastering.',
    accent: 'from-[#8B5CF6]/25 to-[#4C1D95]/20',
    borderHover: 'hover:border-[#8B5CF6]',
    logo: (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
        <rect width="36" height="36" rx="9" fill="#1E0B36" stroke="#8B5CF6" strokeWidth="1.5" />
        <text
          x="18"
          y="23"
          textAnchor="middle"
          fill="#C4B5FD"
          fontFamily="Outfit, sans-serif"
          fontWeight="800"
          fontSize="15"
        >
          Pr
        </text>
      </svg>
    ),
  },
  {
    name: 'Canva',
    category: 'Thumbnails & Graphics',
    description: 'High-CTR video thumbnails, brand kits, typography overlays, and social media assets.',
    accent: 'from-[#06B6D4]/20 to-[#38BDF8]/10',
    borderHover: 'hover:border-[#38BDF8]',
    logo: (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
        <circle cx="18" cy="18" r="16" fill="url(#canvaGrad)" />
        <defs>
          <linearGradient id="canvaGrad" x1="2" y1="2" x2="34" y2="34" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C4CC" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <path
          d="M22.5 21.5C21.2 23 19.3 23.8 17.5 23.8C14.2 23.8 12.2 21.3 12.2 18C12.2 14.5 14.6 12 18 12C19.8 12 21.3 12.7 22.2 13.8"
          stroke="#FFFFFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    name: 'ElevenLabs',
    category: 'AI Voice & Audio',
    description: 'Ultra-realistic voiceovers, dubbing, custom narration, and crisp vocal soundscapes.',
    accent: 'from-[#F8FAFC]/15 to-[#8B5CF6]/10',
    borderHover: 'hover:border-white/50',
    logo: (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
        <rect width="36" height="36" rx="9" fill="#0B0B12" stroke="#29243A" strokeWidth="1.5" />
        <rect x="13" y="10" width="3.5" height="16" rx="1" fill="#F8FAFC" />
        <rect x="19.5" y="10" width="3.5" height="16" rx="1" fill="#F8FAFC" />
      </svg>
    ),
  },
  {
    name: 'Google Flow',
    category: 'AI Filmmaking & VFX',
    description: 'Next-gen AI cinematic shots, seamless scene extensions, and creative visual storytelling.',
    accent: 'from-[#38BDF8]/20 to-[#8B5CF6]/20',
    borderHover: 'hover:border-[#38BDF8]',
    logo: (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
        <rect width="36" height="36" rx="9" fill="#0B0B12" stroke="#38BDF8" strokeWidth="1.3" />
        <path
          d="M9 21C12.5 14 16 14 18 18C20 22 23.5 22 27 15"
          stroke="url(#flowGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="26.5" cy="14.5" r="2" fill="#38BDF8" />
        <defs>
          <linearGradient id="flowGrad" x1="9" y1="18" x2="27" y2="18" gradientUnits="userSpaceOnUse">
            <stop stopColor="#8B5CF6" />
            <stop offset="0.5" stopColor="#38BDF8" />
            <stop offset="1" stopColor="#34D399" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: 'Claude',
    category: 'Scripting & Hooks',
    description: 'AI-powered viral hook ideation, script pacing, retention structuring, and creative direction.',
    accent: 'from-[#F59E0B]/20 to-[#EA580C]/10',
    borderHover: 'hover:border-amber-400/60',
    logo: (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
        <rect width="36" height="36" rx="9" fill="#1C140D" stroke="#D97757" strokeWidth="1.3" />
        <path
          d="M18 8.5V27.5M8.5 18H27.5M11.3 11.3L24.7 24.7M24.7 11.3L11.3 24.7"
          stroke="#D97757"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export const TechStack = () => {
  return (
    <section id="tools" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A]">
      {/* Subtle ambient background glows */}
      <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#8B5CF6]/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#38BDF8]/8 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start mb-14 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
            <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-medium">
              Technology & AI Stack
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
            Tools & Technologies <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">I Use</span>
          </h2>
          <p className="text-[#A1A1AA] text-base mt-2">
            Combining industry-standard editing software with cutting-edge AI tools for faster turnarounds and cinematic results.
          </p>
        </div>

        {/* Technology Cards Grid - Single Horizontal Row on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className={`group p-4 rounded-2xl bg-[#111827] border border-[#29243A] ${tech.borderHover} transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-[#8B5CF6]/10 hover:-translate-y-1 relative overflow-hidden`}
            >
              {/* Subtle top-right gradient accent */}
              <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full bg-gradient-to-br ${tech.accent} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none`} />

              <div className="flex flex-col items-start">
                <div className="w-11 h-11 rounded-xl bg-[#0B0B12] border border-[#29243A] flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300 mb-3">
                  {tech.logo}
                </div>
                <h3 className="text-base font-display font-bold text-[#F8FAFC] group-hover:text-[#38BDF8] transition-colors leading-tight">
                  {tech.name}
                </h3>
                <span className="text-[10px] font-mono text-[#8B5CF6] uppercase tracking-wider mt-0.5 mb-2">
                  {tech.category}
                </span>
                <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
