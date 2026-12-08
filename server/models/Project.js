import mongoose from 'mongoose';
import { PORTFOLIO_CATEGORIES } from '../config/categories.js';

const projectSchema = new mongoose.Schema(
  {
    projectId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    originalFilename: {
      type: String,
      trim: true,
      default: '',
    },
    folder: {
      type: String,
      trim: true,
      default: '',
      index: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    primaryCategory: {
      type: String,
      required: [true, 'Primary category is required'],
      trim: true,
      maxlength: [80, 'Category name cannot exceed 80 characters'],
      index: true,
    },
    additionalCategories: {
      type: [String],
      default: [],
    },
    videoUrl: {
      type: String,
      required: [true, 'Video storage URL is required'],
      trim: true,
    },
    videoPublicId: {
      type: String,
      trim: true,
      default: '',
    },
    thumbnailUrl: {
      type: String,
      trim: true,
      default: '',
    },
    thumbnailPublicId: {
      type: String,
      trim: true,
      default: '',
    },
    aspectRatio: {
      type: String,
      enum: ['16:9', '9:16', '4:5', '1:1'],
      default: '16:9',
    },
    duration: {
      type: String,
      trim: true,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for public listings
projectSchema.index({ status: 1, primaryCategory: 1, createdAt: -1 });

export const Project = mongoose.model('Project', projectSchema);
