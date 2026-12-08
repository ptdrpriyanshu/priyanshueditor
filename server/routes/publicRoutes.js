import express from 'express';
import { Project } from '../models/Project.js';
import { getDBStatus } from '../config/db.js';
import { getMemoryProjects } from '../services/projectFallback.js';
import { getShowcaseConfig } from '../services/showcaseStore.js';

const router = express.Router();

/**
 * GET /api/projects
 * Public endpoint: Returns all published projects only. Drafts are never exposed.
 */
router.get('/', async (req, res) => {
  try {
    const { category, featured } = req.query;
    let publishedList = [];

    if (getDBStatus()) {
      const query = { status: 'published' };
      if (category && category !== 'all') {
        query.$or = [
          { primaryCategory: category },
          { additionalCategories: category },
        ];
      }
      if (featured === 'true') {
        query.featured = true;
      }

      publishedList = await Project.find(query).sort({ createdAt: -1 }).lean();
    } else {
      // In-memory fallback
      let list = getMemoryProjects().filter((p) => p.status === 'published');
      if (category && category !== 'all') {
        list = list.filter(
          (p) =>
            p.primaryCategory === category ||
            (Array.isArray(p.additionalCategories) && p.additionalCategories.includes(category))
        );
      }
      if (featured === 'true') {
        list = list.filter((p) => p.featured === true);
      }
      publishedList = list;
    }

    // Format fields for frontend consumption
    const formatted = publishedList.map((p) => ({
      id: p.projectId || p._id,
      title: p.title,
      description: p.description,
      category: p.primaryCategory,
      primaryCategory: p.primaryCategory,
      additionalCategories: p.additionalCategories || [],
      videoUrl: p.videoUrl,
      thumbnail: p.thumbnailUrl,
      thumbnailUrl: p.thumbnailUrl,
      aspectRatio: p.aspectRatio || '16:9',
      duration: p.duration || '',
      featured: Boolean(p.featured),
      createdAt: p.createdAt,
    }));

    return res.status(200).json({
      success: true,
      count: formatted.length,
      data: formatted,
    });
  } catch (error) {
    console.error('[Public API] Error fetching projects:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve published projects',
    });
  }
});

/**
 * GET /api/projects/showcase
 * Public endpoint: Returns the 3 featured videos for each Instagram phone mockup
 */
router.get('/showcase', async (req, res) => {
  try {
    let publishedList = [];
    if (getDBStatus()) {
      publishedList = await Project.find({ status: 'published' }).sort({ createdAt: -1 }).lean();
    } else {
      publishedList = getMemoryProjects().filter((p) => p.status === 'published');
    }

    const formatProj = (p) => ({
      id: p.projectId || String(p._id),
      title: p.title,
      category: p.primaryCategory,
      videoUrl: p.videoUrl,
      thumbnail: p.thumbnailUrl,
      aspectRatio: p.aspectRatio || '9:16',
      duration: p.duration || '',
    });

    const formatted = publishedList.map(formatProj);
    const byId = new Map(formatted.map((p) => [p.id, p]));
    const config = getShowcaseConfig();

    const resolveSlots = (ids, fallbackStart) => {
      const result = [];
      for (let i = 0; i < 3; i++) {
        const picked = ids?.[i] ? byId.get(ids[i]) : null;
        if (picked) {
          result.push(picked);
        } else {
          // Auto-fill from published videos if slot is not manually assigned
          const fallbackProj = formatted[fallbackStart + i] || formatted[i] || null;
          result.push(fallbackProj);
        }
      }
      return result;
    };

    return res.status(200).json({
      success: true,
      data: {
        ptdr_priyanshu: resolveSlots(config.ptdr_priyanshu, 0),
        waah_shyampur: resolveSlots(config.waah_shyampur, 3),
      },
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to load phone showcase',
    });
  }
});

/**
 * GET /api/projects/:id
 * Public endpoint: Returns single published project by projectId
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    let project = null;

    if (getDBStatus()) {
      project = await Project.findOne({
        $or: [{ projectId: id }, { _id: id.match(/^[0-9a-fA-F]{24}$/) ? id : null }],
        status: 'published',
      }).lean();
    } else {
      project = getMemoryProjects().find(
        (p) => (p.projectId === id || p._id === id) && p.status === 'published'
      );
    }

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found or not published',
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        id: project.projectId || project._id,
        title: project.title,
        description: project.description,
        category: project.primaryCategory,
        primaryCategory: project.primaryCategory,
        additionalCategories: project.additionalCategories || [],
        videoUrl: project.videoUrl,
        thumbnail: project.thumbnailUrl,
        aspectRatio: project.aspectRatio || '16:9',
        duration: project.duration || '',
        featured: Boolean(project.featured),
        createdAt: project.createdAt,
      },
    });
  } catch (error) {
    console.error('[Public API] Error fetching project detail:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve project details',
    });
  }
});

export default router;
