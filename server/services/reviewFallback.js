import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');
const REVIEWS_FILE = path.resolve(DATA_DIR, 'reviews.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    clientName: 'Rohan Sharma',
    role: 'Content Creator (@rohan_vlogs)',
    projectType: 'Cinematic Sunset Velocity Reel',
    rating: 5,
    quote: 'Priyanshu bhai ki editing aur beat sync next level hai! Meri reel par 3x zyada views aaye aur color grading ekdum cinematic thi.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rev-2',
    clientName: 'Vikram Patel',
    role: 'Showroom Owner, Patel Jewellers',
    projectType: 'Grand Jewelry Showroom Inauguration',
    rating: 5,
    quote: 'Humare showroom opening ki reel itni premium bani ki local market me sab log pooch rahe the kisne edit ki hai. Fast delivery & great work!',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rev-3',
    clientName: 'Ananya Verma',
    role: 'Lifestyle & Travel Influencer',
    projectType: 'Village Life & Desi Aesthetic Reel',
    rating: 5,
    quote: 'Best editor for 9:16 Instagram reels! Sound design aur transitions bilkul smooth the. Definitely working together on more projects.',
    createdAt: new Date().toISOString(),
  },
];

let memoryReviews = [];

const loadReviews = () => {
  try {
    if (fs.existsSync(REVIEWS_FILE)) {
      const raw = fs.readFileSync(REVIEWS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memoryReviews = parsed;
        return;
      }
    }
    memoryReviews = [...INITIAL_REVIEWS];
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(memoryReviews, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Reviews Store] Error loading reviews.json:', err.message);
    memoryReviews = [...INITIAL_REVIEWS];
  }
};

const saveReviews = () => {
  try {
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(memoryReviews, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Reviews Store] Error saving reviews.json:', err.message);
  }
};

loadReviews();

export const getReviews = () => memoryReviews;

export const addReview = (review) => {
  const newReview = {
    id: `rev-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    clientName: String(review.clientName || '').trim(),
    role: String(review.role || 'Creator / Client').trim(),
    projectType: String(review.projectType || 'Video Edit').trim(),
    rating: Math.min(5, Math.max(1, Number(review.rating) || 5)),
    quote: String(review.quote || '').trim(),
    createdAt: new Date().toISOString(),
  };
  memoryReviews.unshift(newReview);
  saveReviews();
  return newReview;
};

export const deleteReview = (id) => {
  const index = memoryReviews.findIndex((r) => r.id === id);
  if (index === -1) return null;
  const deleted = memoryReviews.splice(index, 1)[0];
  saveReviews();
  return deleted;
};
