import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { PORTFOLIO_CATEGORIES } from '../config/categories.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');
const FOLDERS_FILE = path.resolve(DATA_DIR, 'folders.json');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

let folders = [];

const loadFolders = () => {
  try {
    if (fs.existsSync(FOLDERS_FILE)) {
      const raw = fs.readFileSync(FOLDERS_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        folders = parsed;
        return;
      }
    }
    folders = [...PORTFOLIO_CATEGORIES];
    fs.writeFileSync(FOLDERS_FILE, JSON.stringify(folders, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Folder Store] Error loading folders.json:', err.message);
    folders = [...PORTFOLIO_CATEGORIES];
  }
};

const saveFolders = () => {
  try {
    fs.writeFileSync(FOLDERS_FILE, JSON.stringify(folders, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Folder Store] Error saving folders.json:', err.message);
  }
};

loadFolders();

export const getFoldersList = (projects = []) => {
  // Ensure any category/folder currently used by a project is included
  const seen = new Set(folders.map((f) => f.toLowerCase()));
  let added = false;

  for (const p of projects) {
    const fName = (p.folder || p.primaryCategory || '').trim();
    if (fName && !seen.has(fName.toLowerCase())) {
      folders.push(fName);
      seen.add(fName.toLowerCase());
      added = true;
    }
  }
  if (added) saveFolders();
  return folders;
};

export const addFolder = (name) => {
  const clean = String(name || '').trim();
  if (!clean) return { error: 'Folder name is required' };
  const exists = folders.some((f) => f.toLowerCase() === clean.toLowerCase());
  if (exists) return { error: 'Folder already exists' };
  folders.push(clean);
  saveFolders();
  return { folder: clean };
};

export const renameFolderInStore = (oldName, newName) => {
  const cleanOld = String(oldName || '').trim();
  const cleanNew = String(newName || '').trim();
  if (!cleanOld || !cleanNew) return { error: 'Both old and new folder names are required' };

  const idx = folders.findIndex((f) => f.toLowerCase() === cleanOld.toLowerCase());
  if (idx === -1) return { error: 'Folder not found' };

  const duplicate = folders.some(
    (f, i) => i !== idx && f.toLowerCase() === cleanNew.toLowerCase()
  );
  if (duplicate) return { error: 'A folder with that name already exists' };

  folders[idx] = cleanNew;
  saveFolders();
  return { oldName: cleanOld, newName: cleanNew };
};

export const deleteFolderFromStore = (name) => {
  const clean = String(name || '').trim();
  const idx = folders.findIndex((f) => f.toLowerCase() === clean.toLowerCase());
  if (idx === -1) return { error: 'Folder not found' };
  if (clean.toLowerCase() === 'cinematic reels') {
    return { error: 'Default "Cinematic Reels" folder cannot be deleted' };
  }
  const removed = folders.splice(idx, 1)[0];
  saveFolders();
  return { removed };
};
