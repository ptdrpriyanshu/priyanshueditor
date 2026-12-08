import React, { useState, useEffect, useRef } from 'react';
import { AdminLayout } from './AdminLayout';
import { categories } from '../data/projects';
import {
  Upload,
  Film,
  Image as ImageIcon,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Save,
  Sparkles,
  Camera,
  Trash2,
  Plus,
  Loader2,
} from 'lucide-react';

const formatDuration = (secs) => {
  if (!secs || Number.isNaN(secs)) return '';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const cleanFileTitle = (filename) => {
  const base = (filename || 'Reel').replace(/\.[^/.]+$/, '').trim();
  return base || `Reel ${new Date().toLocaleDateString()}`;
};

const safeParseJson = async (res) => {
  const text = await res.text();
  if (!text) {
    throw new Error(`Empty response from server (HTTP ${res.status}). Make sure backend server is running on port 5001.`);
  }
  try {
    return JSON.parse(text);
  } catch {
    throw new Error(`Invalid server response (HTTP ${res.status}): ${text.slice(0, 120)}`);
  }
};

/**
 * Reusable Video Timeline Preview + Frame-Capture Thumbnail Editor
 */
function VideoThumbnailEditor({
  videoUrl,
  thumbPreviewUrl,
  aspectRatio,
  duration,
  onMetadataDetected,
  onCaptureFrame,
  onCustomThumbSelect,
}) {
  const videoRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [videoDuration, setVideoDuration] = useState(0);

  const handleLoadedMetadata = () => {
    const vid = videoRef.current;
    if (!vid) return;
    setVideoDuration(vid.duration || 0);
    if (onMetadataDetected && vid.videoWidth && vid.videoHeight) {
      onMetadataDetected({
        aspectRatio: vid.videoWidth >= vid.videoHeight ? '16:9' : '9:16',
        duration: formatDuration(vid.duration),
      });
    }
  };

  const handleSeek = (e) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
    }
  };

  const handleCapture = () => {
    const vid = videoRef.current;
    if (!vid || !vid.videoWidth) return;
    try {
      const canvas = document.createElement('canvas');
      canvas.width = vid.videoWidth;
      canvas.height = vid.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(vid, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          const capturedFile = new File([blob], `thumb-${Date.now()}.jpg`, { type: 'image/jpeg' });
          onCaptureFrame(capturedFile, URL.createObjectURL(blob));
        },
        'image/jpeg',
        0.9
      );
    } catch {
      // Ignore CORS taint errors
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#29243A]">
      {/* Left: Video Player + Timeline Scrubber */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
          <span>Preview & Timeline Scrubber</span>
          <span className="text-[#38BDF8]">
            {aspectRatio} {duration ? `• ${duration}` : ''}
          </span>
        </div>

        <div className="rounded-xl overflow-hidden bg-black border border-[#29243A] flex items-center justify-center max-h-64">
          <video
            ref={videoRef}
            src={videoUrl}
            controls
            muted
            playsInline
            onLoadedMetadata={handleLoadedMetadata}
            onTimeUpdate={() => {
              if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
            }}
            className="max-h-64 w-full object-contain"
          />
        </div>

        {/* Fine Timeline Slider */}
        {videoDuration > 0 && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
              <span>Move slider to pick frame</span>
              <span>
                {formatDuration(currentTime)} / {formatDuration(videoDuration)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={videoDuration}
              step={0.05}
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1.5 rounded-lg appearance-none cursor-pointer accent-[#8B5CF6] bg-[#29243A]"
            />
          </div>
        )}

        <button
          type="button"
          onClick={handleCapture}
          className="w-full py-2.5 px-3 rounded-xl bg-[#38BDF8]/15 hover:bg-[#38BDF8]/25 border border-[#38BDF8]/40 text-[#38BDF8] text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Camera className="w-4 h-4" />
          <span>Set Current Frame as Thumbnail</span>
        </button>
      </div>

      {/* Right: Selected Thumbnail Cover */}
      <div className="space-y-2.5 flex flex-col justify-between">
        <div>
          <span className="block text-[11px] font-mono text-[#A1A1AA] mb-2">
            Selected Thumbnail
          </span>
          <div className="h-52 rounded-xl overflow-hidden bg-[#0B0B12] border border-[#29243A] flex items-center justify-center">
            {thumbPreviewUrl ? (
              <img src={thumbPreviewUrl} alt="Thumbnail preview" className="w-full h-full object-contain" />
            ) : (
              <div className="text-center p-4 text-xs text-gray-500">
                <ImageIcon className="w-8 h-8 mx-auto mb-1 text-gray-600" />
                <span>Auto video frame (or capture from timeline)</span>
              </div>
            )}
          </div>
        </div>

        <label className="w-full py-2.5 px-3 rounded-xl bg-[#0B0B12] hover:border-[#8B5CF6] border border-[#29243A] text-xs font-semibold text-gray-200 flex items-center justify-center gap-2 cursor-pointer transition-colors">
          <ImageIcon className="w-4 h-4 text-[#8B5CF6]" />
          <span>Or Upload Custom Image</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onCustomThumbSelect(file, URL.createObjectURL(file));
            }}
          />
        </label>
      </div>
    </div>
  );
}

export const VideoForm = ({ editId = null }) => {
  const isEditing = Boolean(editId);
  const [availableFolders, setAvailableFolders] = useState(() =>
    categories.filter((c) => c.id !== 'all').map((c) => c.label)
  );

  // --- Shared Category & Status Default ---
  const [defaultCategory, setDefaultCategory] = useState('Cinematic Reels');
  const [batchStatus, setBatchStatus] = useState('published');

  useEffect(() => {
    fetch('/api/admin/folders', { credentials: 'include' })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (json?.success && Array.isArray(json.data)) {
          setAvailableFolders(json.data.map((f) => f.name));
        }
      })
      .catch(() => {});
  }, []);

  // --- Multi-Video Queue (for New Uploads) ---
  const [queue, setQueue] = useState([]);
  const [activeQueueId, setActiveQueueId] = useState(null);
  const [urlInput, setUrlInput] = useState('');

  // --- Single Edit State (when editId is passed) ---
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    primaryCategory: 'Cinematic Reels',
    additionalCategories: [],
    videoUrl: '',
    videoPublicId: '',
    thumbnailUrl: '',
    thumbnailPublicId: '',
    aspectRatio: '9:16',
    duration: '',
    featured: false,
    status: 'published',
  });
  const [editVideoFile, setEditVideoFile] = useState(null);
  const [editVideoPreview, setEditVideoPreview] = useState('');
  const [editThumbFile, setEditThumbFile] = useState(null);
  const [editThumbPreview, setEditThumbPreview] = useState('');

  const [isLoadingProject, setIsLoadingProject] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadStatusText, setUploadStatusText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Load project when editing
  useEffect(() => {
    if (!isEditing) return;

    const fetchProject = async () => {
      setIsLoadingProject(true);
      setError('');
      try {
        const res = await fetch(`/api/admin/projects/${editId}`, { credentials: 'include' });
        const data = await safeParseJson(res);
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Failed to load project details');
        }
        const p = data.data;
        setEditForm({
          title: p.title || '',
          description: p.description || '',
          primaryCategory: p.primaryCategory || 'Cinematic Reels',
          additionalCategories: p.additionalCategories || [],
          videoUrl: p.videoUrl || '',
          videoPublicId: p.videoPublicId || '',
          thumbnailUrl: p.thumbnailUrl || '',
          thumbnailPublicId: p.thumbnailPublicId || '',
          aspectRatio: p.aspectRatio || '9:16',
          duration: p.duration || '',
          featured: Boolean(p.featured),
          status: p.status || 'published',
        });
        if (p.videoUrl) setEditVideoPreview(p.videoUrl);
        if (p.thumbnailUrl) setEditThumbPreview(p.thumbnailUrl);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoadingProject(false);
      }
    };

    fetchProject();
  }, [editId, isEditing]);

  // Add multiple video files to the upload queue
  const handleAddMultipleVideos = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const newItems = files.map((file, idx) => ({
      id: `${Date.now()}-${idx}-${Math.random().toString(36).substring(2, 6)}`,
      videoFile: file,
      originalFilename: file.name,
      videoUrl: '',
      videoPreviewUrl: URL.createObjectURL(file),
      title: cleanFileTitle(file.name),
      primaryCategory: defaultCategory || 'Cinematic Reels',
      aspectRatio: '9:16',
      duration: '',
      thumbFile: null,
      thumbPreviewUrl: '',
      uploadState: 'pending', // 'pending' | 'uploading' | 'done' | 'error'
      errorMsg: '',
    }));

    setQueue((prev) => {
      const merged = [...prev, ...newItems];
      if (!activeQueueId && merged.length > 0) {
        setActiveQueueId(merged[0].id);
      }
      return merged;
    });

    if (!activeQueueId && newItems.length > 0) {
      setActiveQueueId(newItems[0].id);
    }
    e.target.value = '';
  };

  // Add a video via URL to the queue
  const handleAddUrlToQueue = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    const item = {
      id: `${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      videoFile: null,
      videoUrl: trimmed,
      videoPreviewUrl: trimmed,
      title: cleanFileTitle(trimmed.split('/').pop() || 'Video Reel'),
      primaryCategory: defaultCategory || 'Cinematic Reels',
      aspectRatio: '9:16',
      duration: '',
      thumbFile: null,
      thumbPreviewUrl: '',
      uploadState: 'pending',
      errorMsg: '',
    };
    setQueue((prev) => [...prev, item]);
    setActiveQueueId(item.id);
    setUrlInput('');
  };

  const updateQueueItem = (id, updates) => {
    setQueue((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
  };

  const removeQueueItem = (id) => {
    setQueue((prev) => {
      const remaining = prev.filter((item) => item.id !== id);
      if (activeQueueId === id) {
        setActiveQueueId(remaining[0]?.id || null);
      }
      return remaining;
    });
  };

  // Apply chosen category to all queued videos at once
  const handleSelectDefaultCategory = (catLabel) => {
    setDefaultCategory(catLabel);
    setQueue((prev) => prev.map((item) => ({ ...item, primaryCategory: catLabel })));
  };

  // Batch upload all queued videos
  const handleBatchSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (queue.length === 0) {
      setError('Please select at least one video file to upload.');
      return;
    }

    setIsSaving(true);
    let successCount = 0;

    for (let i = 0; i < queue.length; i++) {
      const item = queue[i];
      if (item.uploadState === 'done') {
        successCount++;
        continue;
      }

      updateQueueItem(item.id, { uploadState: 'uploading', errorMsg: '' });
      setUploadStatusText(`Uploading video ${i + 1} of ${queue.length}: "${item.title}"...`);

      try {
        let finalVideoUrl = item.videoUrl;
        let finalVideoPublicId = '';
        let finalThumbUrl = '';
        let finalThumbPublicId = '';

        if (item.videoFile || item.thumbFile) {
          const mediaData = new FormData();
          if (item.videoFile) mediaData.append('video', item.videoFile);
          if (item.thumbFile) mediaData.append('thumbnail', item.thumbFile);

          const uploadRes = await fetch('/api/admin/upload-media', {
            method: 'POST',
            credentials: 'include',
            body: mediaData,
          });
          const uploadJson = await safeParseJson(uploadRes);
          if (!uploadRes.ok || !uploadJson.success) {
            throw new Error(uploadJson.message || 'Media upload failed');
          }

          if (uploadJson.data.videoUrl) {
            finalVideoUrl = uploadJson.data.videoUrl;
            finalVideoPublicId = uploadJson.data.videoPublicId || '';
          }
          if (uploadJson.data.thumbnailUrl) {
            finalThumbUrl = uploadJson.data.thumbnailUrl;
            finalThumbPublicId = uploadJson.data.thumbnailPublicId || '';
          }
        }

        const saveRes = await fetch('/api/admin/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({
            title: item.title.trim() || item.originalFilename || `Reel ${i + 1}`,
            originalFilename: item.originalFilename || '',
            folder: item.primaryCategory.trim() || 'Cinematic Reels',
            description: '',
            primaryCategory: item.primaryCategory.trim() || 'Cinematic Reels',
            additionalCategories: [],
            videoUrl: finalVideoUrl,
            videoPublicId: finalVideoPublicId,
            thumbnailUrl: finalThumbUrl,
            thumbnailPublicId: finalThumbPublicId,
            aspectRatio: item.aspectRatio || '9:16',
            duration: item.duration || '',
            featured: false,
            status: batchStatus,
          }),
        });

        const saveJson = await safeParseJson(saveRes);
        if (!saveRes.ok || !saveJson.success) {
          throw new Error(saveJson.message || 'Failed to save video');
        }

        updateQueueItem(item.id, { uploadState: 'done' });
        successCount++;
      } catch (err) {
        updateQueueItem(item.id, { uploadState: 'error', errorMsg: err.message });
      }
    }

    setIsSaving(false);
    setUploadStatusText('');

    if (successCount === queue.length) {
      setSuccess(`All ${successCount} video(s) uploaded and published live!`);
      setTimeout(() => {
        window.location.href = '/admin/dashboard';
      }, 1000);
    } else if (successCount > 0) {
      setError(`${successCount} of ${queue.length} videos uploaded. Please check the failed item(s) below.`);
    } else {
      setError('Upload failed. Please check the error details and try again.');
    }
  };

  // Single Edit Submit
  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsSaving(true);

    try {
      let payload = { ...editForm };
      if (editVideoFile || editThumbFile) {
        setUploadStatusText('Uploading updated media...');
        const mediaData = new FormData();
        if (editVideoFile) mediaData.append('video', editVideoFile);
        if (editThumbFile) mediaData.append('thumbnail', editThumbFile);

        const uploadRes = await fetch('/api/admin/upload-media', {
          method: 'POST',
          credentials: 'include',
          body: mediaData,
        });
        const uploadJson = await safeParseJson(uploadRes);
        if (!uploadRes.ok || !uploadJson.success) {
          throw new Error(uploadJson.message || 'Media upload failed');
        }
        if (uploadJson.data.videoUrl) {
          payload.videoUrl = uploadJson.data.videoUrl;
          payload.videoPublicId = uploadJson.data.videoPublicId || '';
        }
        if (uploadJson.data.thumbnailUrl) {
          payload.thumbnailUrl = uploadJson.data.thumbnailUrl;
          payload.thumbnailPublicId = uploadJson.data.thumbnailPublicId || '';
        }
      }

      const saveRes = await fetch(`/api/admin/projects/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });
      const saveJson = await safeParseJson(saveRes);
      if (!saveRes.ok || !saveJson.success) {
        throw new Error(saveJson.message || 'Failed to update video');
      }

      setSuccess('Video updated successfully!');
      setTimeout(() => {
        window.location.href = '/admin/dashboard';
      }, 900);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSaving(false);
      setUploadStatusText('');
    }
  };

  const activeItem = queue.find((q) => q.id === activeQueueId) || queue[0] || null;

  return (
    <AdminLayout activeTab={isEditing ? 'dashboard' : 'new'}>
      <div className="w-full max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <a
            href="/admin/dashboard"
            className="p-2 rounded-xl bg-[#111827] border border-[#29243A] text-gray-400 hover:text-white hover:border-[#8B5CF6] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </a>
          <div>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-[#F8FAFC]">
              {isEditing ? 'Edit Video & Thumbnail' : 'Add Multiple Videos'}
            </h1>
            <p className="text-xs text-[#A1A1AA]">
              {isEditing
                ? 'Scrub timeline to update thumbnail or change category.'
                : 'Select multiple videos at once, customize each thumbnail from its timeline, and publish all together.'}
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start gap-3 text-red-300 text-xs">
            <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-400 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-start gap-3 text-emerald-300 text-xs">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-emerald-400 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        {isLoadingProject ? (
          <div className="py-20 text-center flex flex-col items-center justify-center space-y-3">
            <div className="w-8 h-8 border-2 border-[#8B5CF6] border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs font-mono text-[#A1A1AA]">Loading Video...</span>
          </div>
        ) : isEditing ? (
          /* --- SINGLE EDIT MODE --- */
          <form onSubmit={handleEditSubmit} className="space-y-6" noValidate>
            <div className="p-6 rounded-2xl bg-[#111827] border border-[#29243A] space-y-4 shadow-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#A1A1AA] mb-1.5">
                    Title
                  </label>
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(e) => setEditForm((p) => ({ ...p, title: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-sm text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#A1A1AA] mb-1.5">
                    Category / Folder
                  </label>
                  <input
                    type="text"
                    value={editForm.primaryCategory}
                    onChange={(e) => setEditForm((p) => ({ ...p, primaryCategory: e.target.value, folder: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-sm text-[#F8FAFC]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#A1A1AA] mb-1.5">
                    Details / Description
                  </label>
                  <input
                    type="text"
                    value={editForm.description}
                    onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))}
                    placeholder="Optional notes or client details..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-sm text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#A1A1AA] mb-1.5">
                    Status
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm((p) => ({ ...p, status: e.target.value }))}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-sm text-[#F8FAFC]"
                  >
                    <option value="published">Published (Live on Website)</option>
                    <option value="draft">Draft (Hidden in Dashboard)</option>
                  </select>
                </div>
              </div>

              {editVideoPreview && (
                <VideoThumbnailEditor
                  videoUrl={editVideoPreview}
                  thumbPreviewUrl={editThumbPreview}
                  aspectRatio={editForm.aspectRatio}
                  duration={editForm.duration}
                  onMetadataDetected={({ aspectRatio, duration }) =>
                    setEditForm((p) => ({ ...p, aspectRatio, duration: duration || p.duration }))
                  }
                  onCaptureFrame={(file, url) => {
                    setEditThumbFile(file);
                    setEditThumbPreview(url);
                  }}
                  onCustomThumbSelect={(file, url) => {
                    setEditThumbFile(file);
                    setEditThumbPreview(url);
                  }}
                />
              )}
            </div>

            <div className="flex justify-end gap-3">
              <a
                href="/admin/dashboard"
                className="px-6 py-3 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs font-semibold text-[#A1A1AA] hover:text-white"
              >
                Cancel
              </a>
              <button
                type="submit"
                disabled={isSaving}
                className="px-8 py-3 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          </form>
        ) : (
          /* --- MULTI-VIDEO UPLOAD MODE --- */
          <form onSubmit={handleBatchSubmit} className="space-y-6" noValidate>
            {/* STEP 1: Select Multiple Videos */}
            <div className="p-6 rounded-2xl bg-[#111827] border border-[#29243A] space-y-4 shadow-lg">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h2 className="text-sm font-mono uppercase tracking-wider text-[#F8FAFC] flex items-center gap-2">
                  <Film className="w-4 h-4 text-[#8B5CF6]" />
                  <span>1. Select Multiple Videos</span>
                </h2>
                {queue.length > 0 && (
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[#A78BFA]">
                    {queue.length} video{queue.length > 1 ? 's' : ''} queued
                  </span>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <label className="flex-1 flex items-center justify-center gap-2.5 px-5 py-5 rounded-xl bg-[#0B0B12] border-2 border-dashed border-[#8B5CF6]/60 hover:border-[#38BDF8] text-sm font-semibold text-[#F8FAFC] cursor-pointer transition-colors">
                  <Upload className="w-5 h-5 text-[#8B5CF6]" />
                  <span>
                    {queue.length === 0
                      ? 'Add Video(s) — Select 1 or Multiple Videos at Once'
                      : '+ Add More Videos to Queue'}
                  </span>
                  <input
                    type="file"
                    multiple
                    accept="video/mp4,video/webm,video/quicktime"
                    className="hidden"
                    onChange={handleAddMultipleVideos}
                  />
                </label>

                <div className="flex gap-2 sm:w-72">
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="Or paste video URL..."
                    className="flex-1 px-3 py-3 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs text-[#F8FAFC] placeholder-gray-600 focus:outline-none focus:border-[#8B5CF6]"
                  />
                  <button
                    type="button"
                    onClick={handleAddUrlToQueue}
                    className="px-3 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] hover:border-[#8B5CF6] text-xs font-semibold text-[#38BDF8] cursor-pointer"
                    title="Add URL to Queue"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* STEP 2: Category Selection (Applies to Queue) */}
            <div className="p-6 rounded-2xl bg-[#111827] border border-[#29243A] space-y-4 shadow-lg">
              <h2 className="text-sm font-mono uppercase tracking-wider text-[#F8FAFC] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#38BDF8]" />
                <span>2. Pick Category (or Customize Per Video Below)</span>
              </h2>

              <div className="flex flex-wrap gap-2">
                {availableFolders.map((folderName) => {
                  const isSelected = defaultCategory === folderName;
                  return (
                    <button
                      type="button"
                      key={folderName}
                      onClick={() => handleSelectDefaultCategory(folderName)}
                      className={`text-xs font-medium px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#8B5CF6] border-[#8B5CF6] text-white font-semibold shadow-md shadow-[#8B5CF6]/30'
                          : 'bg-[#0B0B12] border-[#29243A] text-gray-300 hover:border-[#8B5CF6]/50 hover:text-white'
                      }`}
                    >
                      {folderName}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={defaultCategory}
                  onChange={(e) => handleSelectDefaultCategory(e.target.value)}
                  placeholder="Or type new folder/category (e.g. College Reels)..."
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#38BDF8]/40 text-xs text-[#F8FAFC] placeholder-gray-500 focus:outline-none focus:border-[#38BDF8]"
                />
                <select
                  value={batchStatus}
                  onChange={(e) => setBatchStatus(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                >
                  <option value="published">Publish Immediately (Visible on Live Site)</option>
                  <option value="draft">Save as Draft (Private in Dashboard)</option>
                </select>
              </div>
            </div>

            {/* STEP 3: Per-Video Queue & Thumbnail Timeline Editor */}
            {queue.length > 0 && (
              <div className="p-6 rounded-2xl bg-[#111827] border border-[#29243A] space-y-5 shadow-lg">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h2 className="text-sm font-mono uppercase tracking-wider text-[#F8FAFC]">
                    3. Customize Thumbnails & Details ({queue.length} Videos)
                  </h2>
                  <span className="text-[11px] font-mono text-[#A1A1AA]">
                    Click any video below to scrub its timeline & pick its thumbnail
                  </span>
                </div>

                {/* Video Queue Selector Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {queue.map((item, idx) => {
                    const isSelected = activeItem?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setActiveQueueId(item.id)}
                        className={`relative rounded-xl p-2 bg-[#0B0B12] border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#8B5CF6] ring-1 ring-[#8B5CF6]/50'
                            : 'border-[#29243A] hover:border-[#8B5CF6]/40'
                        }`}
                      >
                        <div className="relative aspect-video rounded-lg overflow-hidden bg-black mb-2 flex items-center justify-center">
                          {item.thumbPreviewUrl ? (
                            <img
                              src={item.thumbPreviewUrl}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <video
                              src={`${item.videoPreviewUrl}#t=0.5`}
                              preload="metadata"
                              muted
                              playsInline
                              className="w-full h-full object-cover pointer-events-none"
                            />
                          )}

                          {/* Status Overlay */}
                          {item.uploadState === 'uploading' && (
                            <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
                              <Loader2 className="w-5 h-5 text-[#38BDF8] animate-spin" />
                            </div>
                          )}
                          {item.uploadState === 'done' && (
                            <div className="absolute inset-0 bg-emerald-900/60 flex items-center justify-center">
                              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                            </div>
                          )}
                          {item.uploadState === 'error' && (
                            <div className="absolute inset-0 bg-red-900/70 flex items-center justify-center">
                              <AlertCircle className="w-6 h-6 text-red-400" />
                            </div>
                          )}

                          <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-mono text-white">
                            #{idx + 1} • {item.aspectRatio}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[11px] font-medium text-[#F8FAFC] truncate">
                            {item.title}
                          </span>
                          {!isSaving && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeQueueItem(item.id);
                              }}
                              className="p-1 text-gray-500 hover:text-red-400 cursor-pointer"
                              title="Remove video"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        {item.thumbFile && (
                          <span className="block text-[9px] font-mono text-emerald-400 mt-0.5">
                            ✓ Custom thumbnail set
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Active Video Timeline & Category Editor */}
                {activeItem && (
                  <div className="p-4 rounded-xl bg-[#0B0B12] border border-[#29243A] space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#A1A1AA] mb-1">
                          Video Title (Auto-filled)
                        </label>
                        <input
                          type="text"
                          value={activeItem.title}
                          onChange={(e) => updateQueueItem(activeItem.id, { title: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-[#29243A] text-xs text-[#F8FAFC]"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono uppercase text-[#A1A1AA] mb-1">
                          Category for This Video
                        </label>
                        <input
                          type="text"
                          value={activeItem.primaryCategory}
                          onChange={(e) =>
                            updateQueueItem(activeItem.id, { primaryCategory: e.target.value })
                          }
                          className="w-full px-3 py-2 rounded-lg bg-[#111827] border border-[#29243A] text-xs text-[#F8FAFC]"
                        />
                      </div>
                    </div>

                    {activeItem.errorMsg && (
                      <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
                        {activeItem.errorMsg}
                      </div>
                    )}

                    <VideoThumbnailEditor
                      key={activeItem.id}
                      videoUrl={activeItem.videoPreviewUrl}
                      thumbPreviewUrl={activeItem.thumbPreviewUrl}
                      aspectRatio={activeItem.aspectRatio}
                      duration={activeItem.duration}
                      onMetadataDetected={({ aspectRatio, duration }) =>
                        updateQueueItem(activeItem.id, {
                          aspectRatio,
                          duration: duration || activeItem.duration,
                        })
                      }
                      onCaptureFrame={(file, url) =>
                        updateQueueItem(activeItem.id, { thumbFile: file, thumbPreviewUrl: url })
                      }
                      onCustomThumbSelect={(file, url) =>
                        updateQueueItem(activeItem.id, { thumbFile: file, thumbPreviewUrl: url })
                      }
                    />
                  </div>
                )}
              </div>
            )}

            {uploadStatusText && (
              <div className="p-3.5 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-xs font-mono text-[#A78BFA] flex items-center gap-2.5">
                <Loader2 className="w-4 h-4 animate-spin text-[#38BDF8]" />
                <span>{uploadStatusText}</span>
              </div>
            )}

            {/* Final Batch Publish Button */}
            <div className="flex items-center justify-end gap-3">
              <a
                href="/admin/dashboard"
                className="px-6 py-3 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs font-semibold text-[#A1A1AA] hover:text-white transition-colors"
              >
                Cancel
              </a>
              <button
                type="submit"
                disabled={isSaving || queue.length === 0}
                className="px-8 py-3.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-sm font-semibold transition-all shadow-lg shadow-[#8B5CF6]/30 flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSaving ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Uploading {queue.length} Video(s)...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>
                      {batchStatus === 'draft' ? 'Save as Draft' : 'Upload & Publish'}{' '}
                      {queue.length > 0 ? `(${queue.length} Video${queue.length > 1 ? 's' : ''})` : ''}
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </AdminLayout>
  );
};
