import express from 'express';
import fs from 'fs';
import path from 'path';
import { requireAuth } from '../middleware/auth.js';
import { upload } from '../middleware/upload.js';
import { Project } from '../models/Project.js';
import { getDBStatus } from '../config/db.js';
import { PORTFOLIO_CATEGORIES } from '../config/categories.js';
import {
  uploadBufferToCloudinary,
  deleteFromCloudinary,
} from '../services/cloudinaryService.js';
import { isCloudinaryConfigured } from '../config/cloudinary.js';
import {
  getMemoryProjects,
  setMemoryProjects,
  addMemoryProject,
  updateMemoryProject,
  deleteMemoryProject,
} from '../services/projectFallback.js';
import { getShowcaseConfig, updateShowcaseConfig } from '../services/showcaseStore.js';
import {
  getFoldersList,
  addFolder,
  renameFolderInStore,
  deleteFolderFromStore,
} from '../services/folderStore.js';

const router = express.Router();

// Apply auth middleware to ALL admin routes
router.use(requireAuth);

/**
 * Helper to generate a clean URL-friendly projectId
 */
const generateProjectId = (title) => {
  const base = (title || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  const rand = Math.random().toString(36).substring(2, 7);
  return `${base}-${rand}`;
};

/**
 * GET /api/admin/stats
 * Dashboard summary statistics: total projects, published, drafts
 */
router.get('/stats', async (req, res) => {
  try {
    let total = 0;
    let published = 0;
    let drafts = 0;

    if (getDBStatus()) {
      total = await Project.countDocuments();
      published = await Project.countDocuments({ status: 'published' });
      drafts = await Project.countDocuments({ status: 'draft' });
    } else {
      const list = getMemoryProjects();
      total = list.length;
      published = list.filter((p) => p.status === 'published').length;
      drafts = list.filter((p) => p.status === 'draft').length;
    }

    return res.status(200).json({
      success: true,
      stats: {
        total,
        published,
        drafts,
      },
    });
  } catch (error) {
    console.error('[Admin] Stats error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve admin stats',
    });
  }
});

/**
 * GET /api/admin/projects
 * List all projects (published & drafts) with search, category filtering, and status filtering
 */
router.get('/projects', async (req, res) => {
  try {
    const { category, status, search } = req.query;
    let list = [];

    if (getDBStatus()) {
      const query = {};
      if (category && category !== 'all') {
        query.$or = [{ primaryCategory: category }, { additionalCategories: category }];
      }
      if (status && (status === 'draft' || status === 'published')) {
        query.status = status;
      }
      if (search && search.trim()) {
        const regex = new RegExp(search.trim(), 'i');
        query.$and = query.$and || [];
        query.$and.push({
          $or: [{ title: regex }, { description: regex }, { projectId: regex }],
        });
      }

      list = await Project.find(query).sort({ createdAt: -1 }).lean();
    } else {
      list = getMemoryProjects();
      if (category && category !== 'all') {
        list = list.filter(
          (p) =>
            p.primaryCategory === category ||
            (Array.isArray(p.additionalCategories) && p.additionalCategories.includes(category))
        );
      }
      if (status && (status === 'draft' || status === 'published')) {
        list = list.filter((p) => p.status === status);
      }
      if (search && search.trim()) {
        const term = search.trim().toLowerCase();
        list = list.filter(
          (p) =>
            (p.title && p.title.toLowerCase().includes(term)) ||
            (p.description && p.description.toLowerCase().includes(term)) ||
            (p.projectId && p.projectId.toLowerCase().includes(term))
        );
      }
    }

    return res.status(200).json({
      success: true,
      count: list.length,
      data: list,
    });
  } catch (error) {
    console.error('[Admin] List error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve project list',
    });
  }
});

/**
 * GET /api/admin/projects/:id
 * Retrieve single project for editing
 */
router.get('/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let project = null;

    if (getDBStatus()) {
      project = await Project.findOne({
        $or: [{ projectId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
      }).lean();
    } else {
      project = getMemoryProjects().find((p) => p.projectId === id || p._id === id);
    }

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error('[Admin] Get project error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve project details',
    });
  }
});

/**
 * POST /api/admin/upload-media
 * Uploads a video or thumbnail to Cloudinary persistent storage
 */
router.post(
  '/upload-media',
  upload.fields([
    { name: 'video', maxCount: 1 },
    { name: 'thumbnail', maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const videoFile = req.files?.video?.[0];
      const thumbFile = req.files?.thumbnail?.[0];

      if (!videoFile && !thumbFile) {
        return res.status(400).json({
          success: false,
          message: 'No video or thumbnail file provided for upload',
        });
      }

      const uploadResults = {};

      if (videoFile) {
        uploadResults.originalFilename = videoFile.originalname;
        if (!isCloudinaryConfigured) {
          // Direct local file saving to public/videos
          const ext = path.extname(videoFile.originalname) || '.mp4';
          const filename = `reel-${Date.now()}-${Math.random().toString(36).substring(2, 6)}${ext}`;
          const targetDir = path.resolve(process.cwd(), 'public/videos');
          if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
          fs.writeFileSync(path.join(targetDir, filename), videoFile.buffer);
          uploadResults.videoUrl = `/videos/${filename}`;
          uploadResults.videoPublicId = '';
          uploadResults.duration = '0:30';
        } else {
          const videoResult = await uploadBufferToCloudinary(videoFile.buffer, {
            resource_type: 'video',
            folder: 'priyanshueditor/videos',
            eager: [{ format: 'mp4', video_codec: 'h264' }],
            eager_async: true,
          });

          uploadResults.videoUrl = videoResult.secure_url;
          uploadResults.videoPublicId = videoResult.public_id;
          uploadResults.duration = videoResult.duration
            ? `${Math.floor(videoResult.duration / 60)}:${Math.floor(videoResult.duration % 60).toString().padStart(2, '0')}`
            : '';
        }
      }

      if (thumbFile) {
        if (!isCloudinaryConfigured) {
          // Direct local file saving to public/images/portfolio
          const ext = path.extname(thumbFile.originalname) || '.jpg';
          const filename = `cover-${Date.now()}-${Math.random().toString(36).substring(2, 6)}${ext}`;
          const targetDir = path.resolve(process.cwd(), 'public/images/portfolio');
          if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
          fs.writeFileSync(path.join(targetDir, filename), thumbFile.buffer);
          uploadResults.thumbnailUrl = `/images/portfolio/${filename}`;
          uploadResults.thumbnailPublicId = '';
        } else {
          const thumbResult = await uploadBufferToCloudinary(thumbFile.buffer, {
            resource_type: 'image',
            folder: 'priyanshueditor/thumbnails',
            transformation: [{ quality: 'auto:good' }, { fetch_format: 'auto' }],
          });

          uploadResults.thumbnailUrl = thumbResult.secure_url;
          uploadResults.thumbnailPublicId = thumbResult.public_id;
        }
      }

      return res.status(200).json({
        success: true,
        message: 'Media uploaded successfully to persistent cloud storage',
        data: uploadResults,
      });
    } catch (error) {
      console.error('[Admin] Media upload error:', error.message);
      return res.status(500).json({
        success: false,
        message: `Upload failed: ${error.message}`,
      });
    }
  }
);

/**
 * POST /api/admin/projects
 * Create new project with validation and cleanup on failure
 */
router.post('/projects', async (req, res) => {
  let uploadedVideoPublicId = null;
  let uploadedThumbPublicId = null;

  try {
    const {
      title,
      originalFilename,
      folder,
      description,
      primaryCategory,
      additionalCategories,
      videoUrl,
      videoPublicId,
      thumbnailUrl,
      thumbnailPublicId,
      aspectRatio,
      duration,
      featured,
      status,
    } = req.body;

    uploadedVideoPublicId = videoPublicId;
    uploadedThumbPublicId = thumbnailPublicId;

    // Server-side validation
    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Video title is required',
      });
    }

    if (!primaryCategory || !primaryCategory.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Primary category is required',
      });
    }

    if (!videoUrl || !videoUrl.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Video file URL is required',
      });
    }

    const cleanPrimary = primaryCategory.trim();
    const cleanFolder = (folder || cleanPrimary).trim();
    addFolder(cleanFolder);

    // Validate additional categories if passed
    const validAdditional = Array.isArray(additionalCategories)
      ? additionalCategories
          .map((cat) => String(cat).trim())
          .filter((cat) => cat && cat !== cleanPrimary)
      : [];

    const projectId = generateProjectId(title);

    const projectData = {
      projectId,
      title: title.trim(),
      originalFilename: (originalFilename || '').trim(),
      folder: cleanFolder,
      description: (description || '').trim(),
      primaryCategory: cleanPrimary,
      additionalCategories: validAdditional,
      videoUrl: videoUrl.trim(),
      videoPublicId: videoPublicId || '',
      thumbnailUrl: (thumbnailUrl || '').trim(),
      thumbnailPublicId: thumbnailPublicId || '',
      aspectRatio: ['16:9', '9:16', '4:5', '1:1'].includes(aspectRatio) ? aspectRatio : '16:9',
      duration: duration || '',
      featured: Boolean(featured),
      status: status === 'published' ? 'published' : 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    let savedProject = null;

    if (getDBStatus()) {
      const newDoc = new Project(projectData);
      savedProject = await newDoc.save();
    } else {
      savedProject = addMemoryProject({ ...projectData, _id: projectId });
    }

    return res.status(201).json({
      success: true,
      message: `Project "${savedProject.title}" created successfully as ${savedProject.status}`,
      data: savedProject,
    });
  } catch (error) {
    console.error('[Admin] Create project error:', error.message);

    // Rollback / cleanup cloud storage if database insertion fails
    if (uploadedVideoPublicId) {
      deleteFromCloudinary(uploadedVideoPublicId, 'video').catch(() => {});
    }
    if (uploadedThumbPublicId) {
      deleteFromCloudinary(uploadedThumbPublicId, 'image').catch(() => {});
    }

    return res.status(500).json({
      success: false,
      message: `Failed to create project: ${error.message}`,
    });
  }
});

/**
 * PUT /api/admin/projects/:id
 * Update project details
 */
router.put('/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      originalFilename,
      folder,
      description,
      primaryCategory,
      additionalCategories,
      videoUrl,
      videoPublicId,
      thumbnailUrl,
      thumbnailPublicId,
      aspectRatio,
      duration,
      featured,
      status,
    } = req.body;

    const updates = {};
    if (title && title.trim()) updates.title = title.trim();
    if (originalFilename !== undefined) updates.originalFilename = String(originalFilename).trim();
    if (folder && folder.trim()) {
      updates.folder = folder.trim();
      addFolder(updates.folder);
    }
    if (description !== undefined) updates.description = description.trim();
    if (primaryCategory && primaryCategory.trim()) {
      updates.primaryCategory = primaryCategory.trim();
      if (!updates.folder) updates.folder = updates.primaryCategory;
      addFolder(updates.primaryCategory);
    }
    if (Array.isArray(additionalCategories)) {
      updates.additionalCategories = additionalCategories
        .map((cat) => String(cat).trim())
        .filter(Boolean);
    }
    if (videoUrl && videoUrl.trim()) updates.videoUrl = videoUrl.trim();
    if (videoPublicId !== undefined) updates.videoPublicId = videoPublicId;
    if (thumbnailUrl !== undefined) updates.thumbnailUrl = thumbnailUrl.trim();
    if (thumbnailPublicId !== undefined) updates.thumbnailPublicId = thumbnailPublicId;
    if (aspectRatio) updates.aspectRatio = aspectRatio;
    if (duration !== undefined) updates.duration = duration;
    if (featured !== undefined) updates.featured = Boolean(featured);
    if (status && (status === 'draft' || status === 'published')) updates.status = status;
    updates.updatedAt = new Date().toISOString();

    let updated = null;

    if (getDBStatus()) {
      updated = await Project.findOneAndUpdate(
        { $or: [{ projectId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] },
        { $set: updates },
        { new: true, runValidators: true }
      );
    } else {
      updated = updateMemoryProject(id, updates);
    }

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Project not found for update',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Project updated successfully',
      data: updated,
    });
  } catch (error) {
    console.error('[Admin] Update error:', error.message);
    return res.status(500).json({
      success: false,
      message: `Failed to update project: ${error.message}`,
    });
  }
});

/**
 * PATCH /api/admin/projects/:id/publish
 * Fast toggle publish/unpublish status
 */
router.patch('/projects/:id/publish', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status || (status !== 'published' && status !== 'draft')) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either "published" or "draft"',
      });
    }

    let updated = null;

    if (getDBStatus()) {
      updated = await Project.findOneAndUpdate(
        { $or: [{ projectId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] },
        { $set: { status, updatedAt: new Date().toISOString() } },
        { new: true }
      );
    } else {
      updated = updateMemoryProject(id, { status });
    }

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Project not found',
      });
    }

    return res.status(200).json({
      success: true,
      message: `Project status changed to ${status}`,
      data: updated,
    });
  } catch (error) {
    console.error('[Admin] Publish toggle error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to update publish status',
    });
  }
});

/**
 * DELETE /api/admin/projects/:id
 * Delete project from database and delete assets from Cloudinary
 */
router.delete('/projects/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let deleted = null;

    if (getDBStatus()) {
      deleted = await Project.findOneAndDelete({
        $or: [{ projectId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
      });
    } else {
      deleted = deleteMemoryProject(id);
    }

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Project not found for deletion',
      });
    }

    // Clean up persistent assets in Cloudinary if public IDs exist
    if (deleted.videoPublicId) {
      deleteFromCloudinary(deleted.videoPublicId, 'video').catch((err) =>
        console.error('[Cloudinary] Video cleanup error:', err.message)
      );
    }
    if (deleted.thumbnailPublicId) {
      deleteFromCloudinary(deleted.thumbnailPublicId, 'image').catch((err) =>
        console.error('[Cloudinary] Thumbnail cleanup error:', err.message)
      );
    }

    return res.status(200).json({
      success: true,
      message: `Project "${deleted.title}" deleted successfully`,
      data: { id: deleted.projectId || deleted._id },
    });
  } catch (error) {
    console.error('[Admin] Delete error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete project',
    });
  }
});

/**
 * GET /api/admin/showcase
 * Get current phone mockup 3-slot selections
 */
router.get('/showcase', (req, res) => {
  return res.status(200).json({
    success: true,
    data: getShowcaseConfig(),
  });
});

/**
 * PUT /api/admin/showcase
 * Save 3-slot video selections for @ptdr_priyanshu and @waah_shyampur
 */
router.put('/showcase', (req, res) => {
  const { ptdr_priyanshu, waah_shyampur } = req.body;
  const updated = updateShowcaseConfig({ ptdr_priyanshu, waah_shyampur });
  return res.status(200).json({
    success: true,
    message: 'Phone showcase videos updated!',
    data: updated,
  });
});

/**
 * PATCH /api/admin/projects/:id/rename
 * Quick rename a video title
 */
router.patch('/projects/:id/rename', async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'New video name is required' });
    }

    let updated = null;
    if (getDBStatus()) {
      updated = await Project.findOneAndUpdate(
        { $or: [{ projectId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] },
        { $set: { title: title.trim(), updatedAt: new Date().toISOString() } },
        { new: true }
      );
    } else {
      updated = updateMemoryProject(id, { title: title.trim() });
    }

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    return res.status(200).json({
      success: true,
      message: `Renamed to "${updated.title}"`,
      data: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to rename video' });
  }
});

/**
 * PATCH /api/admin/projects/:id/move
 * Move a video to another folder (and update primaryCategory)
 */
router.patch('/projects/:id/move', async (req, res) => {
  try {
    const { id } = req.params;
    const { folder } = req.body;
    if (!folder || !folder.trim()) {
      return res.status(400).json({ success: false, message: 'Target folder is required' });
    }

    const cleanFolder = folder.trim();
    addFolder(cleanFolder);

    let updated = null;
    if (getDBStatus()) {
      updated = await Project.findOneAndUpdate(
        { $or: [{ projectId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }] },
        { $set: { folder: cleanFolder, primaryCategory: cleanFolder, updatedAt: new Date().toISOString() } },
        { new: true }
      );
    } else {
      updated = updateMemoryProject(id, { folder: cleanFolder, primaryCategory: cleanFolder });
    }

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Video not found' });
    }

    return res.status(200).json({
      success: true,
      message: `Moved to folder "${cleanFolder}"`,
      data: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to move video' });
  }
});

/**
 * GET /api/admin/folders
 * List all folders with live video counts
 */
router.get('/folders', async (req, res) => {
  try {
    const projects = getDBStatus() ? await Project.find().lean() : getMemoryProjects();
    const folderNames = getFoldersList(projects);

    const foldersWithCounts = folderNames.map((name) => {
      const norm = name.toLowerCase();
      const matching = projects.filter((p) => {
        const pFolder = (p.folder || p.primaryCategory || '').trim().toLowerCase();
        return pFolder === norm;
      });
      return {
        name,
        count: matching.length,
        publishedCount: matching.filter((p) => p.status === 'published').length,
        draftCount: matching.filter((p) => p.status === 'draft').length,
      };
    });

    return res.status(200).json({
      success: true,
      data: foldersWithCounts,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to load folders' });
  }
});

/**
 * POST /api/admin/folders
 * Create a new custom folder/category
 */
router.post('/folders', (req, res) => {
  const { name } = req.body;
  const result = addFolder(name);
  if (result.error) {
    return res.status(400).json({ success: false, message: result.error });
  }
  return res.status(201).json({
    success: true,
    message: `Folder "${result.folder}" created`,
    data: result.folder,
  });
});

/**
 * PUT /api/admin/folders/:name
 * Rename a folder and update all projects inside it
 */
router.put('/folders/:name', async (req, res) => {
  try {
    const oldName = decodeURIComponent(req.params.name);
    const { newName } = req.body;
    const result = renameFolderInStore(oldName, newName);
    if (result.error) {
      return res.status(400).json({ success: false, message: result.error });
    }

    if (getDBStatus()) {
      await Project.updateMany(
        { $or: [{ folder: result.oldName }, { primaryCategory: result.oldName }] },
        { $set: { folder: result.newName, primaryCategory: result.newName } }
      );
    } else {
      const updatedList = getMemoryProjects().map((p) => {
        const pFolder = (p.folder || p.primaryCategory || '').trim();
        if (pFolder.toLowerCase() === result.oldName.toLowerCase()) {
          return {
            ...p,
            folder: result.newName,
            primaryCategory: result.newName,
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      });
      setMemoryProjects(updatedList);
    }

    return res.status(200).json({
      success: true,
      message: `Folder renamed to "${result.newName}"`,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to rename folder' });
  }
});

/**
 * DELETE /api/admin/folders/:name
 * Delete a folder and safely move its videos to "Cinematic Reels"
 */
router.delete('/folders/:name', async (req, res) => {
  try {
    const folderName = decodeURIComponent(req.params.name);
    const result = deleteFolderFromStore(folderName);
    if (result.error) {
      return res.status(400).json({ success: false, message: result.error });
    }

    const fallbackFolder = 'Cinematic Reels';
    if (getDBStatus()) {
      await Project.updateMany(
        { $or: [{ folder: folderName }, { primaryCategory: folderName }] },
        { $set: { folder: fallbackFolder, primaryCategory: fallbackFolder } }
      );
    } else {
      const updatedList = getMemoryProjects().map((p) => {
        const pFolder = (p.folder || p.primaryCategory || '').trim();
        if (pFolder.toLowerCase() === folderName.toLowerCase()) {
          return {
            ...p,
            folder: fallbackFolder,
            primaryCategory: fallbackFolder,
            updatedAt: new Date().toISOString(),
          };
        }
        return p;
      });
      setMemoryProjects(updatedList);
    }

    return res.status(200).json({
      success: true,
      message: `Folder "${folderName}" deleted. Videos moved to "${fallbackFolder}".`,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete folder' });
  }
});

export default router;
