import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, PlusCircle, LayoutDashboard, Globe, ZoomIn, ZoomOut } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

const ZOOM_LEVELS = [80, 90, 100, 110, 125];

export const AdminLayout = ({ children, activeTab = 'dashboard' }) => {
  const { user, logout } = useAuth();
  const [zoom, setZoom] = useState(() => {
    try {
      const saved = parseInt(localStorage.getItem('admin_zoom_level') || '100', 10);
      return ZOOM_LEVELS.includes(saved) ? saved : 100;
    } catch {
      return 100;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('admin_zoom_level', String(zoom));
    } catch {
      // Ignore storage errors
    }
  }, [zoom]);

  const handleZoomOut = () => {
    const idx = ZOOM_LEVELS.indexOf(zoom);
    if (idx > 0) setZoom(ZOOM_LEVELS[idx - 1]);
  };

  const handleZoomIn = () => {
    const idx = ZOOM_LEVELS.indexOf(zoom);
    if (idx < ZOOM_LEVELS.length - 1) setZoom(ZOOM_LEVELS[idx + 1]);
  };

  return (
    <div className="min-h-screen w-full bg-[#0B0B12] text-[#F8FAFC] flex flex-col font-sans overflow-x-hidden">
      {/* Full-Width Admin Top Navigation */}
      <header className="sticky top-0 z-40 w-full bg-[#111827]/95 backdrop-blur-md border-b border-[#29243A]">
        <div className="w-full px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
          {/* Brand & Portal Badge */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <a href="/admin/dashboard" className="flex items-center gap-2 group flex-shrink-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0B0B12] border border-[#29243A] flex items-center justify-center group-hover:border-[#8B5CF6] transition-colors shadow-inner">
                <span className="font-display font-black text-[#8B5CF6]">P</span>
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="font-display font-bold text-sm tracking-wider text-[#F8FAFC] truncate">
                  {siteConfig.fullName}
                </span>
                <span className="text-[10px] text-[#A1A1AA] font-mono uppercase tracking-widest">
                  Studio Manager
                </span>
              </div>
            </a>
            <span className="hidden lg:inline-block text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#A78BFA]">
              Admin
            </span>
          </div>

          {/* Right Controls: Zoom + Navigation */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            {/* Zoom Controls (+ and -) */}
            <div
              className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-lg bg-[#0B0B12] border border-[#29243A]"
              title="Adjust Dashboard Zoom"
            >
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom === ZOOM_LEVELS[0]}
                className="p-1 rounded hover:bg-white/10 text-[#A1A1AA] hover:text-white disabled:opacity-30 cursor-pointer"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(100)}
                className="text-[11px] font-mono text-[#38BDF8] px-1.5 cursor-pointer hover:underline"
                title="Reset to 100%"
              >
                {zoom}%
              </button>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom === ZOOM_LEVELS[ZOOM_LEVELS.length - 1]}
                className="p-1 rounded hover:bg-white/10 text-[#A1A1AA] hover:text-white disabled:opacity-30 cursor-pointer"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            <nav className="flex items-center gap-1.5 sm:gap-2">
              <a
                href="/admin/dashboard"
                className={`text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeTab === 'dashboard'
                    ? 'bg-[#8B5CF6] text-white'
                    : 'text-[#A1A1AA] hover:text-[#F8FAFC] hover:bg-white/5'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span className="hidden xs:inline sm:inline">Dashboard</span>
              </a>

              <a
                href="/admin/videos/new"
                className={`text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                  activeTab === 'new'
                    ? 'bg-[#8B5CF6] text-white'
                    : 'text-[#38BDF8] border border-[#38BDF8]/40 hover:bg-[#38BDF8]/10'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Add Video</span>
              </a>

              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#A1A1AA] hover:text-[#F8FAFC] px-2 py-1.5 rounded-lg transition-colors hidden md:flex items-center gap-1"
                title="View Public Site"
              >
                <Globe className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Live Site</span>
              </a>

              <button
                onClick={logout}
                className="text-xs font-medium text-gray-400 hover:text-red-400 px-2 py-1.5 rounded-lg border border-transparent hover:border-red-500/30 hover:bg-red-500/10 transition-colors flex items-center gap-1 cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Full-Screen Fluid Content Area with Zoom Support */}
      <main
        className="flex-grow w-full px-3 sm:px-6 py-4 sm:py-6 transition-all duration-200"
        style={{ zoom: `${zoom}%` }}
      >
        {children}
      </main>

      {/* Compact Footer */}
      <footer className="border-t border-[#29243A] py-4 px-4 text-center text-[11px] text-[#A1A1AA] font-mono">
        <span>Priyanshu Patidar Studio Manager • {user?.username || 'admin'}</span>
      </footer>
    </div>
  );
};
