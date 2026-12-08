import React from 'react';
import { Calendar, Clock, ArrowUpRight, BookOpen } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const Blog = () => {
  return (
    <section id="blog" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"></span>
            <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-medium">Articles & Insights</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
            Editing Breakdowns & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Industry Notes</span>
          </h2>
          <p className="text-[#A1A1AA] text-base mt-2">
            Thoughts on algorithmic video retention, pacing psychology, and color grading.
          </p>
        </div>

        {/* Blog Posts Grid */}
        {siteConfig.hasBlogPosts && siteConfig.blogPosts?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteConfig.blogPosts.map((post) => (
              <a
                key={post.id}
                href={post.url}
                className="group p-5 rounded-2xl bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6]/50 transition-all duration-300 flex flex-col justify-between hover:shadow-xl hover:shadow-[#8B5CF6]/10"
              >
                <div>
                  <div className="relative aspect-video rounded-xl overflow-hidden mb-5 bg-[#0B0B12]">
                    <img 
                      src={post.thumbnail} 
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100" 
                      loading="lazy"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B0B12]/80 border border-[#29243A] text-[#38BDF8] font-semibold backdrop-blur-md">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-mono text-[#A1A1AA] mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#38BDF8]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-display font-bold text-[#F8FAFC] mb-2 group-hover:text-[#8B5CF6] transition-colors leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-xs text-[#A1A1AA] leading-relaxed line-clamp-3 mb-4">
                    {post.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#29243A]/80 flex items-center justify-between text-xs font-semibold text-[#8B5CF6] group-hover:text-[#A78BFA] transition-colors">
                  <span>Read Breakdown</span>
                  <ArrowUpRight className="w-4 h-4 text-[#38BDF8] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-2xl bg-[#111827] border border-[#29243A] text-center max-w-xl mx-auto">
            <BookOpen className="w-10 h-10 text-[#8B5CF6] mx-auto mb-3" />
            <h4 className="text-[#F8FAFC] font-bold mb-2">No Articles Published Yet</h4>
            <p className="text-xs text-[#A1A1AA]">New editing tutorials and project case studies will be posted here soon.</p>
          </div>
        )}

      </div>
    </section>
  );
};
