import React, { useState, useEffect, useMemo } from 'react';
import { Play, Film, Sparkles, Filter, ChevronDown, PlusCircle, Video, Eye, ExternalLink } from 'lucide-react';
import { projects as fallbackProjects, categories, categoryLabelToId } from '../data/projects';
import { VideoModal } from '../components/VideoModal';
import { ReelCard } from '../components/ReelCard';

// Items per page
const ITEMS_PER_PAGE = 9;

export const Portfolio = () => {
  const [projectsList, setProjectsList] = useState(fallbackProjects);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [playingProjectId, setPlayingProjectId] = useState(null);
  const [activeVideoProject, setActiveVideoProject] = useState(null);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [isLoadingLive, setIsLoadingLive] = useState(false);

  // Fetch live published projects from backend API
  useEffect(() => {
    const fetchLiveProjects = async () => {
      try {
        setIsLoadingLive(true);
        const res = await fetch('/api/projects');
        if (res.ok) {
          const data = await res.json();
          if (data.success && Array.isArray(data.data) && data.data.length > 0) {
            setProjectsList(data.data);
          }
        }
      } catch (err) {
        // Fallback to static data seamlessly
        console.log('[Portfolio] Utilizing local cached projects');
      } finally {
        setIsLoadingLive(false);
      }
    };

    fetchLiveProjects();
  }, []);

  // Helper to normalize category comparison
  const normalize = (str) => (str || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  // Merge default categories with any custom categories added via Admin
  const allCategories = useMemo(() => {
    const merged = [...categories];
    const seenNorms = new Set(merged.map((c) => normalize(c.label)));

    projectsList.forEach((p) => {
      const catNames = [
        p.category || p.primaryCategory,
        ...(Array.isArray(p.additionalCategories) ? p.additionalCategories : []),
      ].filter(Boolean);

      catNames.forEach((label) => {
        const norm = normalize(label);
        if (norm && !seenNorms.has(norm)) {
          seenNorms.add(norm);
          merged.push({
            id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
            label,
          });
        }
      });
    });

    return merged;
  }, [projectsList]);

  // Calculate project count for each category
  const categoryCounts = useMemo(() => {
    const counts = { all: projectsList.length };
    
    allCategories.forEach(cat => {
      if (cat.id === 'all') return;
      const targetNorm = normalize(cat.label);
      const targetId = cat.id;

      const matching = projectsList.filter(p => {
        const pCatNorm = normalize(p.category || p.primaryCategory);
        const pIdNorm = normalize(categoryLabelToId[p.category || p.primaryCategory] || (p.category || p.primaryCategory));
        const matchesPrimary = pCatNorm === targetNorm || pIdNorm === targetId;

        const matchesAdditional = Array.isArray(p.additionalCategories) && p.additionalCategories.some(addCat => {
          return normalize(addCat) === targetNorm || normalize(categoryLabelToId[addCat] || addCat) === targetId;
        });

        return matchesPrimary || matchesAdditional;
      });

      counts[cat.id] = matching.length;
    });

    return counts;
  }, [projectsList, allCategories]);

  // Filter projects based on selected category
  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'all') {
      return projectsList;
    }

    const currentCatObj = allCategories.find(c => c.id === selectedCategory);
    const targetLabel = currentCatObj ? currentCatObj.label : '';
    const targetNorm = normalize(targetLabel);

    return projectsList.filter(p => {
      const pCatNorm = normalize(p.category || p.primaryCategory);
      const pIdNorm = normalize(categoryLabelToId[p.category || p.primaryCategory] || (p.category || p.primaryCategory));
      const matchesPrimary = pCatNorm === targetNorm || pIdNorm === selectedCategory;

      const matchesAdditional = Array.isArray(p.additionalCategories) && p.additionalCategories.some(addCat => {
        return normalize(addCat) === targetNorm || normalize(categoryLabelToId[addCat] || addCat) === selectedCategory;
      });

      return matchesPrimary || matchesAdditional;
    });
  }, [selectedCategory, projectsList, allCategories]);

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    setVisibleCount(ITEMS_PER_PAGE);

    if (catId === 'all') {
      setPlayingProjectId(null);
      return;
    }

    const currentCatObj = allCategories.find((c) => c.id === catId);
    const targetNorm = normalize(currentCatObj ? currentCatObj.label : '');
    const matching = projectsList.filter((p) => {
      const pCatNorm = normalize(p.category || p.primaryCategory);
      const pIdNorm = normalize(categoryLabelToId[p.category || p.primaryCategory] || (p.category || p.primaryCategory));
      const matchesPrimary = pCatNorm === targetNorm || pIdNorm === catId;
      const matchesAdditional = Array.isArray(p.additionalCategories) && p.additionalCategories.some((addCat) => {
        return normalize(addCat) === targetNorm || normalize(categoryLabelToId[addCat] || addCat) === catId;
      });
      return matchesPrimary || matchesAdditional;
    });

    if (matching.length > 0) {
      setPlayingProjectId(matching[0].id);
    } else {
      setPlayingProjectId(null);
    }
  };

  const handleThumbnailError = (projectId) => {
    setFailedThumbnails(prev => ({ ...prev, [projectId]: true }));
  };

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  };

  const activeCategoryObj = allCategories.find(c => c.id === selectedCategory) || allCategories[0];

  return (
    <section id="portfolio" className="py-24 bg-[#0B0B12] relative border-t border-[#29243A]">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#8B5CF6]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#38BDF8]/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Action Toolbar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#29243A] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse"></span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#8B5CF6] font-semibold">
                Instagram Reels & Cinematic Portfolio
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F8FAFC] tracking-tight">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] via-[#8B5CF6] to-[#38BDF8]">Reels & Edits</span>
            </h2>
            <p className="text-[#A1A1AA] text-sm sm:text-base mt-2">
              High-retention 9:16 vertical edits, speed-ramping, color grading, and commercial films designed for maximum audience engagement.
            </p>
          </div>

          {/* Quick Admin Action Shortcut for Priyanshu */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <a
              href="/admin/login"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6] text-xs font-semibold text-gray-300 hover:text-white transition-all shadow-sm"
              title="Admin CMS - Add or Edit Videos"
            >
              <PlusCircle className="w-4 h-4 text-[#8B5CF6]" />
              <span>+ Add / Edit Video</span>
            </a>
          </div>
        </div>

        {/* Category Navigation Bar */}
        <div className="mb-10">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#29243A]">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
              <Filter className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>Filter Specializations ({allCategories.length - 1} Categories)</span>
            </div>
            <div className="text-xs font-mono text-[#38BDF8]">
              Active: <span className="text-[#F8FAFC] font-semibold">{activeCategoryObj.label}</span> ({categoryCounts[selectedCategory] || 0})
            </div>
          </div>

          {/* Category Filter Pills (Swipeable horizontally on mobile, wrapped on desktop) */}
          <div className="flex overflow-x-auto no-scrollbar pb-2 sm:flex-wrap sm:overflow-visible gap-2 pt-1">
            {allCategories.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              const isSelected = selectedCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`text-xs font-medium px-3.5 sm:px-4 py-2 rounded-xl transition-all duration-200 flex items-center gap-2 border cursor-pointer whitespace-nowrap flex-shrink-0 ${
                    isSelected
                      ? 'bg-[#8B5CF6] border-[#8B5CF6] text-white font-semibold shadow-lg shadow-[#8B5CF6]/30'
                      : 'bg-[#111827] border-[#29243A] text-[#A1A1AA] hover:text-[#F8FAFC] hover:border-[#8B5CF6]/40 hover:bg-[#111827]/80'
                  }`}
                  aria-pressed={isSelected}
                >
                  <span>{cat.label}</span>
                  <span 
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isSelected 
                        ? 'bg-white/20 text-white' 
                        : 'bg-[#0B0B12] text-[#A1A1AA] border border-[#29243A]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Smart Separated 9:16 Vertical & 16:9 Landscape Video Zones */}
        {filteredProjects.length > 0 ? (
          <>
            {(() => {
              const verticalReels = visibleProjects.filter((p) => p.aspectRatio !== '16:9');
              const landscapeVideos = visibleProjects.filter((p) => p.aspectRatio === '16:9');

              return (
                <div className="space-y-12">
                  {/* 9:16 Vertical Reels Zone */}
                  {verticalReels.length > 0 && (
                    <div>
                      {landscapeVideos.length > 0 && (
                        <div className="flex items-center gap-2 mb-4 text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
                          <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
                          <span>9:16 Vertical Reels ({verticalReels.length})</span>
                        </div>
                      )}
                      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
                        {verticalReels.map((project) => (
                          <ReelCard
                            key={project.id}
                            project={project}
                            isActive={playingProjectId === project.id}
                            onActivate={(id) => setPlayingProjectId(id)}
                            onDeactivate={() => setPlayingProjectId(null)}
                            onExpand={(proj) => setActiveVideoProject(proj)}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 16:9 Widescreen Cinema Zone */}
                  {landscapeVideos.length > 0 && (
                    <div>
                      {verticalReels.length > 0 && (
                        <div className="flex items-center gap-2 mb-4 text-xs font-mono uppercase tracking-wider text-[#A1A1AA]">
                          <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
                          <span>16:9 Widescreen Films ({landscapeVideos.length})</span>
                        </div>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                        {landscapeVideos.map((project) => (
                          <ReelCard
                            key={project.id}
                            project={project}
                            isActive={playingProjectId === project.id}
                            onActivate={(id) => setPlayingProjectId(id)}
                            onDeactivate={() => setPlayingProjectId(null)}
                            onExpand={(proj) => setActiveVideoProject(proj)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Pagination Button */}
            {hasMore && (
              <div className="mt-14 text-center">
                <button
                  onClick={handleLoadMore}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#111827] border border-[#29243A] text-sm font-semibold text-[#F8FAFC] hover:border-[#8B5CF6] hover:text-[#38BDF8] hover:bg-[#111827]/80 transition-all shadow-lg cursor-pointer"
                >
                  <span>Load More Reels</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                <p className="text-xs text-[#A1A1AA] mt-2 font-mono">
                  Showing {visibleProjects.length} of {filteredProjects.length} videos
                </p>
              </div>
            )}
          </>
        ) : (
          /* Honest Empty State */
          <div className="p-10 sm:p-14 rounded-3xl bg-[#111827] border border-[#29243A] text-center max-w-xl mx-auto flex flex-col items-center shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-[#0B0B12] border border-[#29243A] flex items-center justify-center text-[#8B5CF6] mb-5 shadow-inner">
              <Film className="w-8 h-8 text-[#38BDF8]" />
            </div>

            <h3 className="text-xl font-display font-bold text-[#F8FAFC] mb-2">
              No Reels in "{activeCategoryObj.label}" Yet
            </h3>

            <p className="text-xs text-[#A1A1AA] leading-relaxed mb-6 max-w-md">
              You can add reels to this category directly through the Admin Dashboard.
            </p>

            <div className="flex items-center gap-3">
              <a
                href="/admin/videos/new"
                className="px-5 py-2.5 rounded-xl bg-[#8B5CF6] text-white text-xs font-semibold hover:bg-[#7C3AED] transition-colors shadow-md shadow-[#8B5CF6]/30"
              >
                + Add Video Now
              </a>
              <button
                onClick={() => handleCategorySelect('all')}
                className="px-5 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-gray-300 text-xs font-semibold hover:text-white transition-colors"
              >
                View All
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Accessible Video Player Modal */}
      {activeVideoProject && (
        <VideoModal
          project={activeVideoProject}
          onClose={() => setActiveVideoProject(null)}
        />
      )}
    </section>
  );
};
