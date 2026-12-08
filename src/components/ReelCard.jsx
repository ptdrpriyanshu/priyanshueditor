import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Download, Maximize2, Film } from 'lucide-react';

const formatTime = (secs) => {
  if (!secs || Number.isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const triggerVideoDownload = async (url, title) => {
  if (!url) return;
  const safeName = (title || 'video-edit')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  const filename = `${safeName}.mp4`;

  if (url.startsWith('/')) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return;
  }

  try {
    const res = await fetch(url);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
  } catch {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
};

export const ReelCard = ({ project, isActive, onActivate, onDeactivate, onExpand }) => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [thumbFailed, setThumbFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const handleCardClick = () => {
    if (!isActive) {
      onActivate(project.id);
    } else if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const handleMuteToggle = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleSeek = (e) => {
    e.stopPropagation();
    const newTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    triggerVideoDownload(project.videoUrl, project.title);
  };

  const handleExpand = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
    onDeactivate();
    onExpand(project);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      onClick={handleCardClick}
      className={`group relative rounded-2xl overflow-hidden bg-[#0B0B12] border transition-all duration-300 cursor-pointer ${
        isActive
          ? 'border-[#8B5CF6] shadow-2xl shadow-[#8B5CF6]/30 ring-1 ring-[#8B5CF6]/50'
          : 'border-[#29243A] hover:border-[#8B5CF6]/70 hover:shadow-xl hover:shadow-[#8B5CF6]/15'
      }`}
    >
      {/* Aspect-Aware Container (9:16 Vertical Reels OR 16:9 Widescreen) — Zero Text Clutter */}
      <div className={`relative w-full overflow-hidden bg-[#0B0B12] ${project.aspectRatio === '16:9' ? 'aspect-video' : 'aspect-[9/16]'}`}>
        {isActive && project.videoUrl ? (
          <video
            ref={videoRef}
            src={project.videoUrl}
            poster={project.thumbnail}
            className="w-full h-full object-cover"
            playsInline
            loop
            muted={isMuted}
            onTimeUpdate={() => {
              if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
            }}
            onLoadedMetadata={() => {
              if (videoRef.current) setDuration(videoRef.current.duration);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        ) : project.thumbnail && !thumbFailed ? (
          <img
            src={project.thumbnail}
            alt={project.title}
            onError={() => setThumbFailed(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
        ) : project.videoUrl ? (
          <video
            src={`${project.videoUrl}#t=0.5`}
            preload="metadata"
            muted
            playsInline
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#0B0B12]">
            <Film className="w-10 h-10 text-[#8B5CF6]/50" />
          </div>
        )}

        {/* Top-Right Hover-Only Quick Action Icons (Download + Fullscreen) */}
        {!isActive && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            {project.videoUrl && (
              <button
                onClick={handleDownload}
                className="p-2 rounded-full bg-black/60 hover:bg-[#8B5CF6] backdrop-blur-md text-white border border-white/10 transition-colors"
                title="Download Video"
                aria-label="Download Video"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              onClick={handleExpand}
              className="p-2 rounded-full bg-black/60 hover:bg-[#8B5CF6] backdrop-blur-md text-white border border-white/10 transition-colors"
              title="Open Full View"
              aria-label="Open Full View"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Center Play Button (only when paused or inactive) */}
        {(!isActive || !isPlaying) && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
            <div className="w-14 h-14 rounded-full bg-black/50 group-hover:bg-[#8B5CF6]/90 backdrop-blur-md text-white flex items-center justify-center border border-white/20 transform scale-95 group-hover:scale-110 transition-all duration-300 shadow-2xl">
              <Play className="w-6 h-6 fill-current translate-x-0.5 text-white" />
            </div>
          </div>
        )}

        {/* Clean Bottom Scrubber Bar (Image 4 Style) when Active */}
        {isActive && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-0 inset-x-0 p-3.5 z-20 bg-gradient-to-t from-black/85 via-black/40 to-transparent space-y-2"
          >
            {/* Seconds Pill + Mute + Download + Expand */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleCardClick}
                  className="p-1.5 rounded-md bg-black/70 hover:bg-[#8B5CF6] text-white transition-colors"
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                </button>
                <span className="px-2 py-0.5 rounded-md bg-black/75 text-[11px] font-mono text-white tabular-nums">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleMuteToggle}
                  className="p-1.5 rounded-full bg-black/60 hover:bg-white/20 text-white transition-colors"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                {project.videoUrl && (
                  <button
                    onClick={handleDownload}
                    className="p-1.5 rounded-full bg-black/60 hover:bg-[#38BDF8] hover:text-black text-white transition-colors"
                    title="Download Video"
                    aria-label="Download Video"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </button>
                )}
                <button
                  onClick={handleExpand}
                  className="p-1.5 rounded-full bg-black/60 hover:bg-[#8B5CF6] text-white transition-colors"
                  title="Fullscreen"
                  aria-label="Fullscreen"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Clean Seek Bar */}
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.1}
              value={currentTime}
              onChange={handleSeek}
              onClick={(e) => e.stopPropagation()}
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-white"
              style={{
                background: `linear-gradient(to right, #FFFFFF ${progressPercent}%, rgba(255,255,255,0.3) ${progressPercent}%)`,
              }}
              aria-label="Seek video"
            />
          </div>
        )}
      </div>
    </div>
  );
};
