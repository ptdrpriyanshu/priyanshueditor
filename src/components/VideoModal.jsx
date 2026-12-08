import React, { useEffect, useRef, useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, AlertCircle, Maximize, Film, Download } from 'lucide-react';
import { triggerVideoDownload } from './ReelCard';

const formatTime = (secs) => {
  if (!secs || Number.isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const VideoModal = ({ project, onClose }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => setHasError(true));
      }
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen();
      }
    }
  };

  if (!project) return null;

  const hasValidVideo = Boolean(project.videoUrl && project.videoUrl.trim());

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      {/* Floating Top-Right Close Button */}
      <button
        onClick={onClose}
        className="fixed top-5 right-5 z-50 p-3 rounded-full bg-black/70 hover:bg-[#8B5CF6] border border-white/20 text-white transition-all shadow-2xl cursor-pointer"
        aria-label="Close fullscreen video"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Fullscreen Video Container */}
      <div
        className="relative w-screen h-screen flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {!hasValidVideo ? (
          <div className="p-8 text-center flex flex-col items-center justify-center space-y-3 max-w-md">
            <div className="w-14 h-14 rounded-2xl bg-[#111827] border border-[#29243A] flex items-center justify-center text-[#8B5CF6]">
              <Film className="w-7 h-7 text-[#38BDF8]" />
            </div>
            <h4 className="text-[#F8FAFC] font-bold text-base">Video File Not Linked Yet</h4>
          </div>
        ) : hasError ? (
          <div className="p-8 text-center flex flex-col items-center justify-center space-y-4 max-w-sm">
            <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h4 className="text-[#F8FAFC] font-bold text-base">Unable to stream video</h4>
          </div>
        ) : (
          <>
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60 z-10 pointer-events-none">
                <div className="w-10 h-10 border-2 border-[#8B5CF6] border-t-[#38BDF8] rounded-full animate-spin"></div>
                <span className="text-xs font-mono text-[#A1A1AA]">Loading Fullscreen Video...</span>
              </div>
            )}

            <video
              ref={videoRef}
              src={project.videoUrl}
              poster={project.thumbnail}
              className="w-full h-full max-w-full max-h-full object-contain cursor-pointer"
              preload="metadata"
              playsInline
              autoPlay
              onLoadedData={() => setIsLoading(false)}
              onLoadedMetadata={() => {
                if (videoRef.current) setDuration(videoRef.current.duration);
              }}
              onTimeUpdate={() => {
                if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
              }}
              onError={() => {
                setIsLoading(false);
                setHasError(true);
              }}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onClick={togglePlay}
            />

            {!isPlaying && !isLoading && (
              <div
                onClick={togglePlay}
                className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15 transition-colors cursor-pointer group"
              >
                <div className="w-20 h-20 rounded-full bg-[#8B5CF6] text-white flex items-center justify-center shadow-2xl shadow-[#8B5CF6]/50 transform group-hover:scale-110 transition-transform">
                  <Play className="w-9 h-9 fill-current translate-x-0.5" />
                </div>
              </div>
            )}

            {/* Minimal Bottom Fullscreen Controls */}
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 bg-gradient-to-t from-black/95 via-black/60 to-transparent space-y-3">
              <div className="max-w-4xl mx-auto space-y-3">
                <input
                  type="range"
                  min={0}
                  max={duration || 100}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => {
                    const val = parseFloat(e.target.value);
                    if (videoRef.current) {
                      videoRef.current.currentTime = val;
                      setCurrentTime(val);
                    }
                  }}
                  className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#8B5CF6]"
                  style={{
                    background: `linear-gradient(to right, #8B5CF6 ${duration > 0 ? (currentTime / duration) * 100 : 0}%, rgba(255,255,255,0.25) ${duration > 0 ? (currentTime / duration) * 100 : 0}%)`,
                  }}
                  aria-label="Seek video"
                />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={togglePlay}
                      className="p-2.5 rounded-full bg-white/15 hover:bg-[#8B5CF6] text-white transition-colors"
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                    >
                      {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>

                    <button
                      onClick={toggleMute}
                      className="p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
                      aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>

                    <span className="text-xs font-mono text-gray-200 tabular-nums">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.videoUrl && (
                      <button
                        onClick={() => triggerVideoDownload(project.videoUrl, project.title)}
                        className="p-2.5 rounded-full bg-white/15 hover:bg-[#38BDF8] hover:text-black text-white transition-colors"
                        title="Download Video"
                        aria-label="Download Video"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={toggleFullscreen}
                      className="p-2.5 rounded-full bg-white/15 hover:bg-[#8B5CF6] text-white transition-colors"
                      aria-label="Native Fullscreen"
                    >
                      <Maximize className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
