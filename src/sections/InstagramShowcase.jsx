import React, { useState, useEffect } from 'react';
import { ExternalLink, Film, Play, TrendingUp } from 'lucide-react';
import { InstagramIcon } from '../components/SocialIcons';
import { siteConfig } from '../config/siteConfig';
import { VideoModal } from '../components/VideoModal';

const accounts = [
  {
    handle: 'ptdr_priyanshu',
    displayName: 'Priyanshu Patidar',
    badge: 'Personal & Editing Hub',
    posts: '53',
    followers: '1,769',
    following: '681',
    category: 'Editor | Cinematographer',
    bio: [
      'Editing the life I love 🎥✨',
      'Editor | Cinematographer 🎬',
      '👻 ptdr_ansh',
    ],
    reachHighlight: 'Cinematic Reels, Weddings & Commercial Edits',
    url: 'https://www.instagram.com/ptdr_priyanshu',
    avatar: siteConfig.profilePhoto,
    accent: 'from-[#8B5CF6] to-[#38BDF8]',
    buttonBg: 'bg-[#8B5CF6] hover:bg-[#7C3AED] shadow-[#8B5CF6]/30',
  },
  {
    handle: 'waah_shyampur',
    displayName: 'Waah Shyampur',
    badge: 'Creator & Promo Page',
    posts: '971',
    followers: '11.9K',
    following: '340',
    category: 'Creator | Editor',
    bio: [
      'Branding Promotion & Information Portal Of Shyampur',
      '🌀 Creator | Editor',
      '📩 DM For Paid Promo',
    ],
    reachHighlight: '243.7K+ views in the last 30 days',
    url: 'https://www.instagram.com/waah_shyampur',
    avatar: null,
    accent: 'from-[#38BDF8] to-[#8B5CF6]',
    buttonBg: 'bg-[#0EA5E9] hover:bg-[#0284C7] shadow-[#38BDF8]/30',
  },
];

export const InstagramShowcase = () => {
  const [showcaseData, setShowcaseData] = useState({
    ptdr_priyanshu: [null, null, null],
    waah_shyampur: [null, null, null],
  });
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    fetch('/api/projects/showcase')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (json?.success && json.data) {
          setShowcaseData(json.data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section id="instagram" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A] overflow-hidden">
      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#38BDF8]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
            <InstagramIcon className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-medium">
              Official Instagram Presence
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
            Connect On <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Instagram</span>
          </h2>
          <p className="text-[#A1A1AA] text-sm sm:text-base mt-2">
            Tap any reel inside the phones to watch fullscreen, or tap below to visit either Instagram profile directly.
          </p>
        </div>

        {/* Side-by-Side Dual Phone Mockups */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-start justify-items-center">
          {accounts.map((acc) => {
            const slots = showcaseData[acc.handle] || [null, null, null];

            return (
              <div key={acc.handle} className="flex flex-col items-center w-full max-w-[340px]">
                {/* iPhone Frame */}
                <div className="w-full rounded-[44px] p-3 bg-gradient-to-b from-[#2E2A3B] via-[#1B1826] to-[#111018] shadow-2xl shadow-black/80 border border-white/10 relative">
                  {/* Dynamic Island */}
                  <div className="w-24 h-5 bg-black rounded-full mx-auto mb-2 flex items-center justify-end px-2">
                    <div className="w-2 h-2 rounded-full bg-[#1E293B]" />
                  </div>

                  {/* Phone Screen */}
                  <div className="rounded-[34px] bg-[#0B0B12] border border-[#29243A] overflow-hidden p-5 space-y-4">
                    {/* Top Handle Bar */}
                    <div className="flex items-center justify-between pb-2 border-b border-[#29243A]/70">
                      <span className="text-sm font-bold text-[#F8FAFC] tracking-tight flex items-center gap-1.5">
                        <span>@{acc.handle}</span>
                        <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#111827] border border-[#29243A] text-[#A78BFA]">
                        {acc.badge}
                      </span>
                    </div>

                    {/* Avatar + Stats Row */}
                    <div className="flex items-center gap-4">
                      <div className={`w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr ${acc.accent} flex-shrink-0`}>
                        <div className="w-full h-full rounded-full bg-[#111827] overflow-hidden flex items-center justify-center">
                          {acc.avatar ? (
                            <img
                              src={acc.avatar}
                              alt={acc.displayName}
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <span className="font-display font-black text-lg text-[#38BDF8]">WS</span>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 flex-1 text-center">
                        <div>
                          <div className="text-sm font-bold text-[#F8FAFC]">{acc.posts}</div>
                          <div className="text-[10px] text-[#A1A1AA]">posts</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#F8FAFC]">{acc.followers}</div>
                          <div className="text-[10px] text-[#A1A1AA]">followers</div>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-[#F8FAFC]">{acc.following}</div>
                          <div className="text-[10px] text-[#A1A1AA]">following</div>
                        </div>
                      </div>
                    </div>

                    {/* Name & Bio */}
                    <div className="space-y-1">
                      <div className="text-sm font-bold text-[#F8FAFC]">{acc.displayName}</div>
                      <div className="text-[11px] text-[#38BDF8] font-medium">{acc.category}</div>
                      {acc.bio.map((line, i) => (
                        <p key={i} className="text-xs text-gray-300 leading-snug">
                          {line}
                        </p>
                      ))}
                    </div>

                    {/* Reach Highlight Box */}
                    <div className="p-3 rounded-xl bg-[#111827] border border-[#29243A] flex items-center gap-2.5">
                      <TrendingUp className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span className="text-[11px] font-mono text-gray-200 leading-tight">
                        {acc.reachHighlight}
                      </span>
                    </div>

                    {/* 3 Live Clickable Reel Slots inside Phone */}
                    <div className="grid grid-cols-3 gap-1.5 pt-1">
                      {[0, 1, 2].map((slotIdx) => {
                        const reel = slots[slotIdx];
                        return reel ? (
                          <button
                            key={reel.id || slotIdx}
                            type="button"
                            onClick={() => setActiveVideo(reel)}
                            className="group aspect-[9/16] rounded-lg bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6] flex items-center justify-center relative overflow-hidden cursor-pointer"
                            title={`Watch ${reel.title}`}
                          >
                            {reel.thumbnail ? (
                              <img
                                src={reel.thumbnail}
                                alt={reel.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                            ) : (
                              <video
                                src={`${reel.videoUrl}#t=0.5`}
                                preload="metadata"
                                muted
                                playsInline
                                className="w-full h-full object-cover pointer-events-none"
                              />
                            )}
                            <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                              <div className="w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#8B5CF6] transition-colors">
                                <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
                              </div>
                            </div>
                          </button>
                        ) : (
                          <div
                            key={slotIdx}
                            className="aspect-[9/16] rounded-lg bg-[#111827] border border-[#29243A] flex items-center justify-center relative overflow-hidden"
                          >
                            <div className={`absolute inset-0 bg-gradient-to-br ${acc.accent} opacity-15`} />
                            <Film className="w-4 h-4 text-white/50" />
                          </div>
                        );
                      })}
                    </div>

                    {/* Home Indicator */}
                    <div className="w-24 h-1 bg-white/20 rounded-full mx-auto mt-2" />
                  </div>
                </div>

                {/* Direct Tap Link Button Below Phone */}
                <a
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 w-full py-3.5 px-6 rounded-2xl ${acc.buttonBg} text-white font-semibold text-sm flex items-center justify-center gap-2.5 shadow-lg transition-all duration-300 transform hover:-translate-y-0.5`}
                >
                  <InstagramIcon className="w-4 h-4" />
                  <span>Open @{acc.handle}</span>
                  <ExternalLink className="w-4 h-4 opacity-80" />
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Video Modal when clicking a reel inside the phone */}
      {activeVideo && (
        <VideoModal
          project={activeVideo}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </section>
  );
};
