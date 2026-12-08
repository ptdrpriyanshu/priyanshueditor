import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PORTFOLIO_CATEGORIES } from './config/categories.js';
import { getMemoryProjects, setMemoryProjects } from './services/projectFallback.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_VIDEOS_DIR = path.resolve(__dirname, '../public/videos');
const PUBLIC_THUMBS_DIR = path.resolve(__dirname, '../public/images/portfolio');

const VIDEO_EXTS = new Set(['.mp4', '.mov', '.webm', '.m4v']);
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);

const KEYWORD_CATEGORY_MAP = [
  { keywords: ['wedding', 'bride', 'groom', 'haldi', 'mehndi', 'shaadi', 'baraat'], category: 'Wedding Films' },
  { keywords: ['village', 'desi', 'gaon', 'khet', 'rural'], category: 'Village Reels' },
  { keywords: ['car', 'thar', 'scorpio', 'fortuner', 'delivery', 'bmw', 'audi', 'suv'], category: 'Car Edits & Delivery' },
  { keywords: ['bike', 'bus', 'truck', 'ktm', 'bullet', 'royal enfield', 'tractor'], category: 'Bike, Bus & Truck Edits' },
  { keywords: ['police', 'ips', 'dsp', 'khaki', 'singham', 'army', 'fauji'], category: 'Police Reels' },
  { keywords: ['griha', 'home', 'house', 'pravesh', 'vastu'], category: 'Home Inauguration & Griha Pravesh' },
  { keywords: ['shop', 'showroom', 'store', 'dukaan', 'jewelry', 'jewellers'], category: 'Shop & Showroom Opening' },
  { keywords: ['office', 'inauguration', 'opening', 'corporate'], category: 'Office Inauguration' },
  { keywords: ['temple', 'mandir', 'puja', 'bhajan', 'navratri', 'ganesh', 'diwali', 'holi', 'religious', 'cultural'], category: 'Religious & Cultural Events' },
  { keywords: ['travel', 'trip', 'manali', 'kedarnath', 'ladakh', 'goa', 'mountain'], category: 'Travel Films' },
  { keywords: ['promo', 'business', 'brand', 'ad', 'commercial', 'product'], category: 'Business Promotions' },
  { keywords: ['event', 'party', 'birthday', 'dj', 'concert'], category: 'Event Films' },
];

const formatTitle = (filename) => {
  const base = path.basename(filename, path.extname(filename));
  return base
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase()) || 'Untitled Reel';
};

const makeSlug = (title) => {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
  const rand = Math.random().toString(36).substring(2, 7);
  return `${base || 'reel'}-${rand}`;
};

const matchCategory = (folderName, fileName) => {
  if (folderName) {
    const norm = folderName.toLowerCase().trim();
    const exact = PORTFOLIO_CATEGORIES.find((c) => c.toLowerCase() === norm);
    if (exact) return exact;
    // Allow custom subfolder name directly as category
    return folderName.trim();
  }

  const lowerFile = fileName.toLowerCase();
  for (const entry of KEYWORD_CATEGORY_MAP) {
    if (entry.keywords.some((kw) => lowerFile.includes(kw))) {
      return entry.category;
    }
  }
  return 'Cinematic Reels';
};

const scanFolder = (dir, rootDir, results = []) => {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      scanFolder(fullPath, rootDir, results);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (VIDEO_EXTS.has(ext)) {
        const relDir = path.relative(rootDir, dir);
        const topFolder = relDir ? relDir.split(path.sep)[0] : '';
        results.push({ fullPath, fileName: entry.name, dir, topFolder });
      }
    }
  }
  return results;
};

const findMatchingThumb = (dir, videoFileName) => {
  const baseName = path.basename(videoFileName, path.extname(videoFileName));
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const ext = path.extname(f).toLowerCase();
    if (IMAGE_EXTS.has(ext)) {
      const imgBase = path.basename(f, ext);
      if (imgBase.toLowerCase() === baseName.toLowerCase()) {
        return path.join(dir, f);
      }
    }
  }
  return null;
};

async function runImport() {
  const inputPath = process.argv[2];
  if (!inputPath) {
    console.error('\nUsage: npm run import-videos "/path/to/your/portfolio-folder"\n');
    process.exit(1);
  }

  const resolvedSource = path.resolve(inputPath);
  if (!fs.existsSync(resolvedSource) || !fs.statSync(resolvedSource).isDirectory()) {
    console.error(`\nError: Folder not found at "${resolvedSource}"\n`);
    process.exit(1);
  }

  if (!fs.existsSync(PUBLIC_VIDEOS_DIR)) fs.mkdirSync(PUBLIC_VIDEOS_DIR, { recursive: true });
  if (!fs.existsSync(PUBLIC_THUMBS_DIR)) fs.mkdirSync(PUBLIC_THUMBS_DIR, { recursive: true });

  console.log(`\nScanning folder: ${resolvedSource}`);
  const foundVideos = scanFolder(resolvedSource, resolvedSource);

  if (foundVideos.length === 0) {
    console.log('No .mp4, .mov, .webm, or .m4v videos found in that folder.');
    process.exit(0);
  }

  console.log(`Found ${foundVideos.length} video(s). Importing...\n`);

  const existingProjects = getMemoryProjects();
  const existingTitles = new Set(existingProjects.map((p) => (p.title || '').toLowerCase()));
  const newProjects = [];
  let skipped = 0;

  for (const item of foundVideos) {
    const title = formatTitle(item.fileName);
    if (existingTitles.has(title.toLowerCase())) {
      console.log(`- Skipped (already exists): ${title}`);
      skipped++;
      continue;
    }

    const category = matchCategory(item.topFolder, item.fileName);
    const ext = path.extname(item.fileName);
    const destVideoName = `reel-${Date.now()}-${Math.random().toString(36).substring(2, 6)}${ext}`;
    fs.copyFileSync(item.fullPath, path.join(PUBLIC_VIDEOS_DIR, destVideoName));

    let thumbnailUrl = '';
    const thumbPath = findMatchingThumb(item.dir, item.fileName);
    if (thumbPath) {
      const thumbExt = path.extname(thumbPath);
      const destThumbName = `cover-${Date.now()}-${Math.random().toString(36).substring(2, 6)}${thumbExt}`;
      fs.copyFileSync(thumbPath, path.join(PUBLIC_THUMBS_DIR, destThumbName));
      thumbnailUrl = `/images/portfolio/${destThumbName}`;
    }

    const projectId = makeSlug(title);
    const now = new Date().toISOString();

    newProjects.push({
      projectId,
      _id: projectId,
      title,
      description: '',
      primaryCategory: category,
      additionalCategories: [],
      videoUrl: `/videos/${destVideoName}`,
      videoPublicId: '',
      thumbnailUrl,
      thumbnailPublicId: '',
      aspectRatio: '9:16',
      duration: '',
      featured: false,
      status: 'published',
      createdAt: now,
      updatedAt: now,
    });

    existingTitles.add(title.toLowerCase());
    console.log(`+ Imported: "${title}" -> [${category}]`);
  }

  if (newProjects.length > 0) {
    setMemoryProjects([...newProjects, ...existingProjects]);
  }

  console.log(`\nDone! Imported: ${newProjects.length}, Skipped: ${skipped}`);
  console.log('Restart your server (npm run server) if it is already running to see all new videos immediately.\n');
}

runImport().catch((err) => {
  console.error('Import failed:', err);
  process.exit(1);
});
