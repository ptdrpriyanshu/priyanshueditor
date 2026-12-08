import React, { useState, useEffect, useMemo, useRef } from 'react';
import { AdminLayout } from './AdminLayout';
import { VideoModal } from '../components/VideoModal';
import {
  Film,
  PlusCircle,
  Eye,
  EyeOff,
  Edit,
  Trash2,
  Search,
  CheckCircle2,
  AlertCircle,
  Play,
  Folder,
  FolderPlus,
  FolderOpen,
  MoreVertical,
  ArrowRightLeft,
  Pencil,
  Archive,
  UploadCloud,
  Smartphone,
  MessageSquare,
  Star,
  Save,
  ExternalLink,
  X,
} from 'lucide-react';

export const AdminDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [folders, setFolders] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [showcase, setShowcase] = useState({
    ptdr_priyanshu: ['', '', ''],
    waah_shyampur: ['', '', ''],
  });

  // Active Navigation State
  const [activeSection, setActiveSection] = useState('videos'); // 'videos' | 'showcase' | 'reviews'
  const [selectedFolder, setSelectedFolder] = useState('all'); // 'all' | 'drafts' | folderName
  const [selectedStatus, setSelectedStatus] = useState('all'); // 'all' | 'published' | 'draft'
  const [searchQuery, setSearchQuery] = useState('');

  // UI & Loading States
  const [isLoading, setIsLoading] = useState(true);
  const [actionError, setActionError] = useState('');
  const [actionSuccess, setActionSuccess] = useState('');
  const [isSavingShowcase, setIsSavingShowcase] = useState(false);

  // Modals & Context Menu
  const [previewProject, setPreviewProject] = useState(null);
  const [deleteConfirmProject, setDeleteConfirmProject] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Context Menu (Right-click on Desktop, 3-dot / Long-press on Mobile)
  const [contextMenu, setContextMenu] = useState(null); // { project, x, y }
  const longPressTimer = useRef(null);

  // Quick Rename Video Modal
  const [renameModal, setRenameModal] = useState(null); // { project, title }

  // Quick Move Folder Modal
  const [moveModal, setMoveModal] = useState(null); // { project, targetFolder }

  // Folder Create / Rename Modal
  const [newFolderName, setNewFolderName] = useState('');
  const [showNewFolderInput, setShowNewFolderInput] = useState(false);
  const [renameFolderModal, setRenameFolderModal] = useState(null); // { oldName, newName }

  const fetchDashboardData = async () => {
    setIsLoading(true);
    setActionError('');
    try {
      const [projectsRes, foldersRes, reviewsRes, showcaseRes] = await Promise.all([
        fetch('/api/admin/projects', { credentials: 'include' }),
        fetch('/api/admin/folders', { credentials: 'include' }),
        fetch('/api/reviews'),
        fetch('/api/admin/showcase', { credentials: 'include' }),
      ]);

      if (projectsRes.ok) {
        const projectsData = await projectsRes.json();
        if (projectsData.success) setProjects(projectsData.data || []);
      } else {
        throw new Error('Failed to load project records');
      }

      if (foldersRes.ok) {
        const foldersData = await foldersRes.json();
        if (foldersData.success) setFolders(foldersData.data || []);
      }

      if (reviewsRes.ok) {
        const reviewsData = await reviewsRes.json();
        if (reviewsData.success) setReviews(reviewsData.data || []);
      }

      if (showcaseRes.ok) {
        const showcaseData = await showcaseRes.json();
        if (showcaseData.success && showcaseData.data) setShowcase(showcaseData.data);
      }
    } catch (err) {
      setActionError(err.message || 'Unable to connect to server');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Close context menu on outside click or Escape
  useEffect(() => {
    const closeMenu = () => setContextMenu(null);
    const onKey = (e) => {
      if (e.key === 'Escape') setContextMenu(null);
    };
    window.addEventListener('click', closeMenu);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', closeMenu);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const stats = useMemo(() => {
    const total = projects.length;
    const published = projects.filter((p) => p.status === 'published').length;
    const drafts = projects.filter((p) => p.status === 'draft').length;
    return { total, published, drafts };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const pFolder = (p.folder || p.primaryCategory || '').trim();

      if (selectedFolder === 'drafts') {
        if (p.status !== 'draft') return false;
      } else if (selectedFolder !== 'all') {
        if (pFolder.toLowerCase() !== selectedFolder.toLowerCase()) return false;
      }

      if (selectedFolder !== 'drafts' && selectedStatus !== 'all') {
        if (p.status !== selectedStatus) return false;
      }

      const q = searchQuery.trim().toLowerCase();
      if (q) {
        const match =
          (p.title && p.title.toLowerCase().includes(q)) ||
          (p.originalFilename && p.originalFilename.toLowerCase().includes(q)) ||
          (pFolder && pFolder.toLowerCase().includes(q)) ||
          (p.projectId && p.projectId.toLowerCase().includes(q));
        if (!match) return false;
      }

      return true;
    });
  }, [projects, selectedFolder, selectedStatus, searchQuery]);

  // Open Context Menu (Right Click or Three-dot Button)
  const openContextMenu = (e, project) => {
    e.preventDefault();
    e.stopPropagation();
    const menuWidth = 210;
    const menuHeight = 250;
    const clientX = e.clientX || (e.touches?.[0]?.clientX ?? window.innerWidth / 2);
    const clientY = e.clientY || (e.touches?.[0]?.clientY ?? window.innerHeight / 2);

    const x = Math.min(clientX, window.innerWidth - menuWidth - 12);
    const y = Math.min(clientY, window.innerHeight - menuHeight - 12);
    setContextMenu({ project, x: Math.max(12, x), y: Math.max(12, y) });
  };

  const handleTouchStart = (e, project) => {
    const touch = e.touches?.[0];
    if (!touch) return;
    longPressTimer.current = setTimeout(() => {
      openContextMenu({ preventDefault: () => {}, stopPropagation: () => {}, clientX: touch.clientX, clientY: touch.clientY }, project);
    }, 500);
  };

  const handleTouchEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  // Toggle Published <-> Draft
  const handleTogglePublish = async (project) => {
    const nextStatus = project.status === 'published' ? 'draft' : 'published';
    setActionError('');
    setActionSuccess('');
    try {
      const id = project.projectId || project._id;
      const res = await fetch(`/api/admin/projects/${id}/publish`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Status update failed');

      setProjects((prev) =>
        prev.map((p) => ((p.projectId || p._id) === id ? { ...p, status: nextStatus } : p))
      );
      setActionSuccess(
        nextStatus === 'draft'
          ? `"${project.title}" moved to Drafts (hidden from live site).`
          : `"${project.title}" restored & published live!`
      );
    } catch (err) {
      setActionError(err.message);
    }
  };

  // Rename Video
  const handleRenameSubmit = async (e) => {
    e.preventDefault();
    if (!renameModal || !renameModal.title.trim()) return;
    const id = renameModal.project.projectId || renameModal.project._id;
    try {
      const res = await fetch(`/api/admin/projects/${id}/rename`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ title: renameModal.title.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Rename failed');

      setProjects((prev) =>
        prev.map((p) => ((p.projectId || p._id) === id ? { ...p, title: data.data.title } : p))
      );
      setActionSuccess(`Renamed to "${data.data.title}"`);
      setRenameModal(null);
    } catch (err) {
      setActionError(err.message);
    }
  };

  // Move Video to Folder
  const handleMoveSubmit = async (e) => {
    e.preventDefault();
    if (!moveModal || !moveModal.targetFolder.trim()) return;
    const id = moveModal.project.projectId || moveModal.project._id;
    try {
      const res = await fetch(`/api/admin/projects/${id}/move`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ folder: moveModal.targetFolder.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Move failed');

      setActionSuccess(`Moved "${moveModal.project.title}" to "${moveModal.targetFolder.trim()}"`);
      setMoveModal(null);
      fetchDashboardData();
    } catch (err) {
      setActionError(err.message);
    }
  };

  // Delete Video Permanently
  const handleDelete = async () => {
    if (!deleteConfirmProject) return;
    setIsDeleting(true);
    setActionError('');
    setActionSuccess('');
    try {
      const id = deleteConfirmProject.projectId || deleteConfirmProject._id;
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Failed to delete project');

      setProjects((prev) => prev.filter((p) => (p.projectId || p._id) !== id));
      setActionSuccess(`"${deleteConfirmProject.title}" deleted permanently.`);
      setDeleteConfirmProject(null);
      fetchDashboardData();
    } catch (err) {
      setActionError(err.message);
    } finally {
      setIsDeleting(false);
    }
  };

  // Create Folder
  const handleCreateFolder = async (e) => {
    e.preventDefault();
    if (!newFolderName.trim()) return;
    try {
      const res = await fetch('/api/admin/folders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: newFolderName.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Could not create folder');

      setActionSuccess(`Folder "${data.data}" created!`);
      setNewFolderName('');
      setShowNewFolderInput(false);
      fetchDashboardData();
    } catch (err) {
      setActionError(err.message);
    }
  };

  // Rename Folder
  const handleRenameFolder = async (e) => {
    e.preventDefault();
    if (!renameFolderModal || !renameFolderModal.newName.trim()) return;
    try {
      const encoded = encodeURIComponent(renameFolderModal.oldName);
      const res = await fetch(`/api/admin/folders/${encoded}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ newName: renameFolderModal.newName.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Could not rename folder');

      if (selectedFolder === renameFolderModal.oldName) {
        setSelectedFolder(renameFolderModal.newName.trim());
      }
      setActionSuccess(`Folder renamed to "${renameFolderModal.newName.trim()}"`);
      setRenameFolderModal(null);
      fetchDashboardData();
    } catch (err) {
      setActionError(err.message);
    }
  };

  // Delete Folder
  const handleDeleteFolder = async (folderName) => {
    try {
      const encoded = encodeURIComponent(folderName);
      const res = await fetch(`/api/admin/folders/${encoded}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.message || 'Could not delete folder');

      if (selectedFolder === folderName) setSelectedFolder('all');
      setActionSuccess(data.message);
      fetchDashboardData();
    } catch (err) {
      setActionError(err.message);
    }
  };

  // Save Phone Showcase
  const handleSaveShowcase = async () => {
    setIsSavingShowcase(true);
    try {
      const res = await fetch('/api/admin/showcase', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(showcase),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setActionSuccess('Phone 3-Video Showcase updated!');
      } else {
        throw new Error(data.message || 'Failed to update showcase');
      }
    } catch (err) {
      setActionError(err.message);
    } finally {
      setIsSavingShowcase(false);
    }
  };

  // Delete Review
  const handleDeleteReview = async (reviewId) => {
    try {
      const res = await fetch(`/api/reviews/${reviewId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setReviews((prev) => prev.filter((r) => r.id !== reviewId));
        setActionSuccess('Review deleted.');
      }
    } catch {
      setActionError('Failed to delete review');
    }
  };

  return (
    <AdminLayout activeTab="dashboard">
      <div className="w-full space-y-5">
        {/* Top Studio Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#111827] border border-[#29243A] rounded-2xl p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-lg sm:text-2xl font-display font-bold text-[#F8FAFC]">
              Studio <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#A78BFA] to-[#38BDF8]">Workspace</span>
            </h1>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-lg bg-[#0B0B12] border border-[#29243A] text-[#F8FAFC]">
                Total: {stats.total}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
                Live: {stats.published}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8]">
                Drafts: {stats.drafts}
              </span>
            </div>
          </div>

          {/* Section Switcher + Add Video CTA */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveSection('videos')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeSection === 'videos'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'bg-[#0B0B12] border border-[#29243A] text-[#A1A1AA] hover:text-white'
              }`}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span>Folders & Videos</span>
            </button>
            <button
              onClick={() => setActiveSection('showcase')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeSection === 'showcase'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'bg-[#0B0B12] border border-[#29243A] text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Phone Slots</span>
            </button>
            <button
              onClick={() => setActiveSection('reviews')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                activeSection === 'reviews'
                  ? 'bg-[#8B5CF6] text-white'
                  : 'bg-[#0B0B12] border border-[#29243A] text-[#A1A1AA] hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Reviews ({reviews.length})</span>
            </button>

            <a
              href="/admin/videos/new"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] hover:opacity-90 text-white font-semibold text-xs shadow-lg shadow-[#8B5CF6]/30"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Upload Videos</span>
            </a>
          </div>
        </div>

        {/* Notifications */}
        {actionSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-emerald-300 text-xs">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>{actionSuccess}</span>
            </div>
            <button onClick={() => setActionSuccess('')} className="text-emerald-400 hover:text-white cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {actionError && (
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-between text-red-300 text-xs">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{actionError}</span>
            </div>
            <button onClick={() => setActionError('')} className="text-red-400 hover:text-white cursor-pointer">
              Dismiss
            </button>
          </div>
        )}

        {/* SECTION 1: FOLDER-WISE VIDEO MANAGER */}
        {activeSection === 'videos' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT SIDEBAR: FOLDERS LIST */}
            <aside className="lg:col-span-3 bg-[#111827] border border-[#29243A] rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA] font-semibold">
                  Folders ({folders.length})
                </span>
                <button
                  onClick={() => setShowNewFolderInput((p) => !p)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/40 text-[#A78BFA] hover:bg-[#8B5CF6] hover:text-white transition-colors cursor-pointer"
                >
                  <FolderPlus className="w-3.5 h-3.5" />
                  <span>New</span>
                </button>
              </div>

              {showNewFolderInput && (
                <form onSubmit={handleCreateFolder} className="flex gap-1.5">
                  <input
                    type="text"
                    value={newFolderName}
                    onChange={(e) => setNewFolderName(e.target.value)}
                    placeholder="e.g. College Reels"
                    className="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-[#0B0B12] border border-[#8B5CF6] text-xs text-[#F8FAFC] focus:outline-none"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-2.5 py-1.5 rounded-lg bg-[#8B5CF6] text-white text-xs font-semibold cursor-pointer"
                  >
                    Add
                  </button>
                </form>
              )}

              {/* Quick Views: All Videos & Drafts */}
              <div className="space-y-1 pb-2 border-b border-[#29243A]">
                <button
                  onClick={() => setSelectedFolder('all')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    selectedFolder === 'all'
                      ? 'bg-[#8B5CF6] text-white font-semibold'
                      : 'text-[#A1A1AA] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Film className="w-4 h-4" />
                    <span>All Videos</span>
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/25">
                    {stats.total}
                  </span>
                </button>

                <button
                  onClick={() => setSelectedFolder('drafts')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    selectedFolder === 'drafts'
                      ? 'bg-[#38BDF8] text-black font-semibold'
                      : 'text-[#A1A1AA] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Archive className="w-4 h-4" />
                    <span>Drafts Bin</span>
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/25">
                    {stats.drafts}
                  </span>
                </button>
              </div>

              {/* Scrollable Folders List */}
              <div className="space-y-1 max-h-[55vh] overflow-y-auto pr-1">
                {folders.map((folder) => {
                  const isSelected = selectedFolder.toLowerCase() === folder.name.toLowerCase();
                  return (
                    <div
                      key={folder.name}
                      className={`group flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                        isSelected
                          ? 'bg-[#8B5CF6]/20 border border-[#8B5CF6]/50 text-[#F8FAFC] font-semibold'
                          : 'text-[#A1A1AA] hover:bg-white/5 hover:text-white border border-transparent'
                      }`}
                    >
                      <button
                        onClick={() => setSelectedFolder(folder.name)}
                        className="flex items-center gap-2 flex-1 min-w-0 text-left cursor-pointer"
                      >
                        <Folder className={`w-4 h-4 flex-shrink-0 ${isSelected ? 'text-[#8B5CF6]' : 'text-[#38BDF8]/70'}`} />
                        <span className="truncate">{folder.name}</span>
                      </button>

                      <div className="flex items-center gap-1 flex-shrink-0">
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B0B12] text-gray-300">
                          {folder.count}
                        </span>
                        <button
                          onClick={() => setRenameFolderModal({ oldName: folder.name, newName: folder.name })}
                          className="p-1 text-gray-500 hover:text-[#38BDF8] opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          title="Rename Folder"
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                        {folder.name.toLowerCase() !== 'cinematic reels' && (
                          <button
                            onClick={() => handleDeleteFolder(folder.name)}
                            className="p-1 text-gray-500 hover:text-red-400 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                            title="Delete Folder"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* RIGHT MAIN AREA: SEARCH + FOLDER VIDEO GRID */}
            <div className="lg:col-span-9 space-y-4">
              {/* Search & Status Filter Bar */}
              <div className="p-3.5 rounded-2xl bg-[#111827] border border-[#29243A] flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-display font-bold text-[#F8FAFC] px-1">
                  <FolderOpen className="w-4 h-4 text-[#8B5CF6]" />
                  <span>
                    {selectedFolder === 'all'
                      ? 'All Videos'
                      : selectedFolder === 'drafts'
                      ? 'Drafts (Private)'
                      : selectedFolder}
                  </span>
                  <span className="text-xs font-mono text-[#38BDF8]">({filteredProjects.length})</span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2 flex-1 sm:max-w-lg">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search filename, title, or folder..."
                      className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs text-[#F8FAFC] placeholder-gray-500 focus:outline-none focus:border-[#8B5CF6]"
                    />
                  </div>

                  {selectedFolder !== 'drafts' && (
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs text-[#F8FAFC] focus:outline-none focus:border-[#8B5CF6]"
                    >
                      <option value="all">All Status</option>
                      <option value="published">Published Only</option>
                      <option value="draft">Drafts Only</option>
                    </select>
                  )}
                </div>
              </div>

              {/* Helper Tip */}
              <div className="text-[11px] font-mono text-[#A1A1AA] px-1 flex items-center justify-between flex-wrap gap-2">
                <span>Tip: Right-click any video (or tap ⋮ on mobile) to Rename, Move Folder, Move to Draft, or Delete.</span>
              </div>

              {/* Videos Grid */}
              {isLoading ? (
                <div className="py-20 text-center flex flex-col items-center justify-center space-y-3 bg-[#111827] rounded-2xl border border-[#29243A]">
                  <div className="w-8 h-8 border-2 border-[#8B5CF6] border-t-transparent rounded-full animate-spin" />
                  <span className="text-xs font-mono text-[#A1A1AA]">Loading Studio Files...</span>
                </div>
              ) : filteredProjects.length === 0 ? (
                <div className="py-16 px-4 text-center flex flex-col items-center justify-center bg-[#111827] rounded-2xl border border-[#29243A]">
                  <Film className="w-10 h-10 text-[#38BDF8] mb-3" />
                  <h3 className="text-base font-bold text-[#F8FAFC] mb-1">No Videos in This View</h3>
                  <p className="text-xs text-[#A1A1AA] max-w-sm mb-4">
                    Upload new videos directly into this folder or switch folders on the left.
                  </p>
                  <a
                    href="/admin/videos/new"
                    className="px-4 py-2 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold"
                  >
                    + Upload Videos
                  </a>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                  {filteredProjects.map((p) => {
                    const id = p.projectId || p._id;
                    const isPublished = p.status === 'published';
                    const pFolder = p.folder || p.primaryCategory;

                    return (
                      <div
                        key={id}
                        onContextMenu={(e) => openContextMenu(e, p)}
                        onTouchStart={(e) => handleTouchStart(e, p)}
                        onTouchEnd={handleTouchEnd}
                        className="group rounded-2xl bg-[#111827] border border-[#29243A] hover:border-[#8B5CF6]/70 overflow-hidden flex flex-col justify-between transition-all shadow-lg"
                      >
                        {/* Thumbnail / Video Frame */}
                        <div
                          onClick={() => setPreviewProject(p)}
                          className="relative aspect-video bg-[#0B0B12] cursor-pointer overflow-hidden flex items-center justify-center"
                        >
                          {p.thumbnailUrl ? (
                            <img
                              src={p.thumbnailUrl}
                              alt={p.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : p.videoUrl ? (
                            <video
                              src={`${p.videoUrl}#t=0.5`}
                              preload="metadata"
                              muted
                              playsInline
                              className="w-full h-full object-cover pointer-events-none"
                            />
                          ) : (
                            <Film className="w-8 h-8 text-[#8B5CF6]/50" />
                          )}

                          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                            <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#8B5CF6] transition-colors">
                              <Play className="w-4 h-4 fill-current translate-x-0.5" />
                            </div>
                          </div>

                          {/* Status Badge */}
                          <span
                            className={`absolute top-2 left-2 text-[10px] font-mono px-2 py-0.5 rounded-full backdrop-blur-md border ${
                              isPublished
                                ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-300'
                                : 'bg-amber-500/20 border-amber-400/40 text-amber-300'
                            }`}
                          >
                            {isPublished ? 'Published' : 'Draft'}
                          </span>

                          {/* Aspect Ratio Badge */}
                          <span className="absolute top-2 right-2 text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/70 text-gray-200 border border-white/10">
                            {p.aspectRatio || '9:16'}
                          </span>
                        </div>

                        {/* Video Metadata & Quick Actions */}
                        <div className="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3
                                className="text-sm font-semibold text-[#F8FAFC] truncate flex-1"
                                title={p.originalFilename || p.title}
                              >
                                {p.title}
                              </h3>
                              {/* Mobile & Desktop 3-dot Menu Trigger */}
                              <button
                                onClick={(e) => openContextMenu(e, p)}
                                className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 cursor-pointer flex-shrink-0"
                                aria-label="Video actions"
                              >
                                <MoreVertical className="w-4 h-4" />
                              </button>
                            </div>
                            {p.originalFilename && p.originalFilename !== p.title && (
                              <p className="text-[10px] font-mono text-gray-500 truncate">
                                File: {p.originalFilename}
                              </p>
                            )}
                            <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B0B12] border border-[#29243A] text-[#38BDF8] truncate max-w-full">
                                {pFolder}
                              </span>
                            </div>
                          </div>

                          {/* Bottom Quick Buttons */}
                          <div className="pt-2 border-t border-[#29243A]/70 flex items-center justify-between gap-1">
                            <button
                              onClick={() => handleTogglePublish(p)}
                              className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border transition-colors cursor-pointer flex items-center gap-1 ${
                                isPublished
                                  ? 'bg-[#0B0B12] border-[#29243A] text-amber-300 hover:border-amber-400/50'
                                  : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25'
                              }`}
                            >
                              {isPublished ? (
                                <>
                                  <EyeOff className="w-3 h-3" />
                                  <span>To Draft</span>
                                </>
                              ) : (
                                <>
                                  <UploadCloud className="w-3 h-3" />
                                  <span>Publish</span>
                                </>
                              )}
                            </button>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => setRenameModal({ project: p, title: p.title })}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-[#38BDF8] hover:bg-white/5 cursor-pointer"
                                title="Rename"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <a
                                href={`/admin/videos/edit/${id}`}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-[#8B5CF6] hover:bg-white/5"
                                title="Edit Details & Thumbnail"
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </a>
                              <button
                                onClick={() => setDeleteConfirmProject(p)}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SECTION 2: PHONE 3-VIDEO SHOWCASE */}
        {activeSection === 'showcase' && (
          <div className="rounded-2xl bg-[#111827] border border-[#29243A] p-5 sm:p-6 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-display font-bold text-[#F8FAFC]">
                  Instagram Phone 3-Video Showcase
                </h2>
                <p className="text-xs text-[#A1A1AA]">
                  Choose which 3 videos appear inside each phone mockup on your live site (or leave on Auto).
                </p>
              </div>
              <button
                onClick={handleSaveShowcase}
                disabled={isSavingShowcase}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold cursor-pointer disabled:opacity-50 self-start sm:self-auto"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{isSavingShowcase ? 'Saving...' : 'Save Phone Videos'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {['ptdr_priyanshu', 'waah_shyampur'].map((accountKey) => (
                <div key={accountKey} className="p-4 rounded-xl bg-[#0B0B12] border border-[#29243A] space-y-3">
                  <div className="text-xs font-mono font-bold text-[#38BDF8]">@{accountKey} (3 Slots)</div>
                  {[0, 1, 2].map((slotIdx) => (
                    <div key={slotIdx} className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-gray-500 w-12">Slot {slotIdx + 1}</span>
                      <select
                        value={showcase[accountKey]?.[slotIdx] || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setShowcase((prev) => {
                            const nextArr = [...(prev[accountKey] || ['', '', ''])];
                            nextArr[slotIdx] = val;
                            return { ...prev, [accountKey]: nextArr };
                          });
                        }}
                        className="flex-1 px-3 py-2 rounded-lg bg-[#111827] border border-[#29243A] text-xs text-[#F8FAFC]"
                      >
                        <option value="">Auto (Latest Video)</option>
                        {projects
                          .filter((p) => p.status === 'published')
                          .map((p) => {
                            const pid = p.projectId || p._id;
                            return (
                              <option key={pid} value={pid}>
                                {p.title} ({p.folder || p.primaryCategory})
                              </option>
                            );
                          })}
                      </select>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECTION 3: CLIENT REVIEWS */}
        {activeSection === 'reviews' && (
          <div className="rounded-2xl bg-[#111827] border border-[#29243A] p-5 sm:p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-display font-bold text-[#F8FAFC]">
                Client & Creator Reviews ({reviews.length})
              </h2>
              <a
                href="/#testimonial"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-mono text-[#8B5CF6] hover:text-[#38BDF8] flex items-center gap-1"
              >
                <span>View Public Section</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {reviews.length === 0 ? (
              <p className="text-xs text-[#A1A1AA]">No client reviews yet.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-4 rounded-xl bg-[#0B0B12] border border-[#29243A] flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                          ))}
                        </div>
                        <button
                          onClick={() => handleDeleteReview(rev.id)}
                          className="p-1 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 cursor-pointer"
                          title="Delete Review"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      {rev.projectType && (
                        <span className="inline-block text-[10px] font-mono text-[#38BDF8] mb-1.5">
                          {rev.projectType}
                        </span>
                      )}
                      <p className="text-xs text-gray-300">"{rev.quote}"</p>
                    </div>
                    <div className="pt-2 border-t border-[#29243A] flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-[#F8FAFC]">{rev.clientName}</span>
                      <span className="text-[#A1A1AA] truncate max-w-[140px]">{rev.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* FLOATING RIGHT-CLICK / MOBILE CONTEXT MENU */}
      {contextMenu && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{ top: contextMenu.y, left: contextMenu.x }}
          className="fixed z-50 w-52 rounded-xl bg-[#111827] border border-[#8B5CF6]/50 shadow-2xl py-1.5 text-xs text-[#F8FAFC]"
        >
          <button
            onClick={() => {
              setPreviewProject(contextMenu.project);
              setContextMenu(null);
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Preview Video</span>
          </button>

          <button
            onClick={() => {
              setRenameModal({ project: contextMenu.project, title: contextMenu.project.title });
              setContextMenu(null);
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5 text-[#A78BFA]" />
            <span>Rename Video</span>
          </button>

          <button
            onClick={() => {
              setMoveModal({
                project: contextMenu.project,
                targetFolder: contextMenu.project.folder || contextMenu.project.primaryCategory,
              });
              setContextMenu(null);
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-[#38BDF8]" />
            <span>Move to Folder</span>
          </button>

          <button
            onClick={() => {
              handleTogglePublish(contextMenu.project);
              setContextMenu(null);
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-white/5 flex items-center gap-2.5 cursor-pointer"
          >
            {contextMenu.project.status === 'published' ? (
              <>
                <EyeOff className="w-3.5 h-3.5 text-amber-400" />
                <span>Move to Draft</span>
              </>
            ) : (
              <>
                <UploadCloud className="w-3.5 h-3.5 text-emerald-400" />
                <span>Restore & Publish</span>
              </>
            )}
          </button>

          <a
            href={`/admin/videos/edit/${contextMenu.project.projectId || contextMenu.project._id}`}
            className="w-full px-3.5 py-2 text-left hover:bg-white/5 flex items-center gap-2.5"
          >
            <Edit className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>Edit Full Details</span>
          </a>

          <div className="my-1 border-t border-[#29243A]" />

          <button
            onClick={() => {
              setDeleteConfirmProject(contextMenu.project);
              setContextMenu(null);
            }}
            className="w-full px-3.5 py-2 text-left hover:bg-red-500/10 text-red-400 flex items-center gap-2.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Permanently</span>
          </button>
        </div>
      )}

      {/* RENAME VIDEO MODAL */}
      {renameModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={handleRenameSubmit}
            className="w-full max-w-md p-6 rounded-2xl bg-[#111827] border border-[#29243A] space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#F8FAFC]">Rename Video</h3>
              <button type="button" onClick={() => setRenameModal(null)} className="text-gray-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              value={renameModal.title}
              onChange={(e) => setRenameModal((p) => ({ ...p, title: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#8B5CF6] text-sm text-[#F8FAFC] focus:outline-none"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRenameModal(null)}
                className="px-4 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs text-[#A1A1AA] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#8B5CF6] text-white text-xs font-semibold cursor-pointer"
              >
                Save Name
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MOVE TO FOLDER MODAL */}
      {moveModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={handleMoveSubmit}
            className="w-full max-w-md p-6 rounded-2xl bg-[#111827] border border-[#29243A] space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#F8FAFC]">Move Video to Folder</h3>
              <button type="button" onClick={() => setMoveModal(null)} className="text-gray-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <select
              value={moveModal.targetFolder}
              onChange={(e) => setMoveModal((p) => ({ ...p, targetFolder: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#8B5CF6] text-sm text-[#F8FAFC]"
            >
              {folders.map((f) => (
                <option key={f.name} value={f.name}>
                  {f.name} ({f.count})
                </option>
              ))}
            </select>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setMoveModal(null)}
                className="px-4 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs text-[#A1A1AA] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#8B5CF6] text-white text-xs font-semibold cursor-pointer"
              >
                Move Video
              </button>
            </div>
          </form>
        </div>
      )}

      {/* RENAME FOLDER MODAL */}
      {renameFolderModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <form
            onSubmit={handleRenameFolder}
            className="w-full max-w-md p-6 rounded-2xl bg-[#111827] border border-[#29243A] space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#F8FAFC]">Rename Folder</h3>
              <button type="button" onClick={() => setRenameFolderModal(null)} className="text-gray-400 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              value={renameFolderModal.newName}
              onChange={(e) => setRenameFolderModal((p) => ({ ...p, newName: e.target.value }))}
              className="w-full px-4 py-2.5 rounded-xl bg-[#0B0B12] border border-[#8B5CF6] text-sm text-[#F8FAFC] focus:outline-none"
              autoFocus
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRenameFolderModal(null)}
                className="px-4 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs text-[#A1A1AA] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#8B5CF6] text-white text-xs font-semibold cursor-pointer"
              >
                Save Folder Name
              </button>
            </div>
          </form>
        </div>
      )}

      {/* VIDEO MODAL PREVIEW */}
      {previewProject && (
        <VideoModal
          project={{
            ...previewProject,
            category: previewProject.primaryCategory,
            thumbnail: previewProject.thumbnailUrl,
          }}
          onClose={() => setPreviewProject(null)}
        />
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deleteConfirmProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-2xl bg-[#111827] border border-[#29243A] shadow-2xl">
            <h3 className="text-base font-bold text-[#F8FAFC] mb-2">Delete Video Permanently?</h3>
            <p className="text-xs text-[#A1A1AA] leading-relaxed mb-6">
              Are you sure you want to delete <span className="text-[#F8FAFC] font-semibold">"{deleteConfirmProject.title}"</span>? If you just want to hide it from the public website, use <strong>Move to Draft</strong> instead.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setDeleteConfirmProject(null)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl bg-[#0B0B12] border border-[#29243A] text-xs font-semibold text-[#A1A1AA] cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
              >
                {isDeleting ? 'Deleting...' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
};
