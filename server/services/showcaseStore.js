import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');
const SHOWCASE_FILE = path.resolve(DATA_DIR, 'showcase.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

let showcaseConfig = {
  ptdr_priyanshu: ['', '', ''],
  waah_shyampur: ['', '', ''],
};

const loadShowcase = () => {
  try {
    if (fs.existsSync(SHOWCASE_FILE)) {
      const raw = fs.readFileSync(SHOWCASE_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        showcaseConfig = {
          ptdr_priyanshu: Array.isArray(parsed.ptdr_priyanshu) ? parsed.ptdr_priyanshu.slice(0, 3) : ['', '', ''],
          waah_shyampur: Array.isArray(parsed.waah_shyampur) ? parsed.waah_shyampur.slice(0, 3) : ['', '', ''],
        };
      }
    }
  } catch (err) {
    console.error('[Showcase Store] Error loading showcase.json:', err.message);
  }
};

const saveShowcase = () => {
  try {
    fs.writeFileSync(SHOWCASE_FILE, JSON.stringify(showcaseConfig, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Showcase Store] Error saving showcase.json:', err.message);
  }
};

loadShowcase();

export const getShowcaseConfig = () => showcaseConfig;

export const updateShowcaseConfig = (nextConfig) => {
  showcaseConfig = {
    ptdr_priyanshu: Array.isArray(nextConfig.ptdr_priyanshu)
      ? [0, 1, 2].map((i) => String(nextConfig.ptdr_priyanshu[i] || ''))
      : showcaseConfig.ptdr_priyanshu,
    waah_shyampur: Array.isArray(nextConfig.waah_shyampur)
      ? [0, 1, 2].map((i) => String(nextConfig.waah_shyampur[i] || ''))
      : showcaseConfig.waah_shyampur,
  };
  saveShowcase();
  return showcaseConfig;
};
