import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '../data');
const JSON_FILE = path.resolve(DATA_DIR, 'projects.json');

// Ensure directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Default initial high-impact 9:16 reels (similar to MNV / Instagram video creators)
const INITIAL_PROJECTS = [
  {
    projectId: "cinematic-sunset-velocity-01",
    _id: "cinematic-sunset-velocity-01",
    title: "Cinematic Sunset Velocity Reel",
    description: "High-energy speed-ramped visual edit with customized sound design and Hollywood-grade teal & orange grade.",
    primaryCategory: "Cinematic Reels",
    additionalCategories: ["Social Media Reels", "Travel Films"],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    videoPublicId: "",
    thumbnailUrl: "https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=800&q=80",
    thumbnailPublicId: "",
    aspectRatio: "9:16",
    duration: "0:30",
    featured: true,
    status: "published",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    projectId: "village-aesthetic-reel-02",
    _id: "village-aesthetic-reel-02",
    title: "Village Life & Desi Aesthetic Reel",
    description: "Raw rural morning vibes with immersive ambient foley, traditional music sync, and golden hour grade.",
    primaryCategory: "Village Reels",
    additionalCategories: ["Cinematic Reels", "Personal Edits"],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    videoPublicId: "",
    thumbnailUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    thumbnailPublicId: "",
    aspectRatio: "9:16",
    duration: "0:25",
    featured: true,
    status: "published",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    projectId: "royal-heritage-wedding-03",
    _id: "royal-heritage-wedding-03",
    title: "Royal Heritage Wedding Teaser",
    description: "Slow-motion emotional bridal entry with traditional shehnai beats, seamless match cuts, and warm film tones.",
    primaryCategory: "Wedding Films",
    additionalCategories: ["Event Films", "Cinematic Reels"],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4",
    videoPublicId: "",
    thumbnailUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80",
    thumbnailPublicId: "",
    aspectRatio: "9:16",
    duration: "0:45",
    featured: true,
    status: "published",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    projectId: "supercar-delivery-night-04",
    _id: "supercar-delivery-night-04",
    title: "Thar & Supercar Delivery Cinematic",
    description: "Aggressive bass drop sync, glowing neon lights, exhaust flames sound effects, and hyperlapse delivery cuts.",
    primaryCategory: "Car Edits & Delivery",
    additionalCategories: ["Bike, Bus & Truck Edits", "Social Media Reels"],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    videoPublicId: "",
    thumbnailUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    thumbnailPublicId: "",
    aspectRatio: "9:16",
    duration: "0:30",
    featured: true,
    status: "published",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    projectId: "showroom-opening-commercial-05",
    _id: "showroom-opening-commercial-05",
    title: "Grand Jewelry Showroom Inauguration",
    description: "Premium retail showcase edit with dynamic motion graphics, ribbon cutting energy, and client testimonials.",
    primaryCategory: "Shop & Showroom Opening",
    additionalCategories: ["Business Promotions", "Office Inauguration"],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    videoPublicId: "",
    thumbnailUrl: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80",
    thumbnailPublicId: "",
    aspectRatio: "9:16",
    duration: "0:40",
    featured: false,
    status: "published",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    projectId: "police-reels-heroic-06",
    _id: "police-reels-heroic-06",
    title: "Singham Vibe Police Officer Reel",
    description: "Slow-motion uniform swagger, heavy impact risers, dramatic police sirens, and high-contrast moody grade.",
    primaryCategory: "Police Reels",
    additionalCategories: ["Personal Edits", "Cinematic Reels"],
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
    videoPublicId: "",
    thumbnailUrl: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=800&q=80",
    thumbnailPublicId: "",
    aspectRatio: "9:16",
    duration: "0:28",
    featured: false,
    status: "published",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Load persisted JSON or initialize with default sample projects
let memoryProjects = [];

const loadFromFile = () => {
  try {
    if (fs.existsSync(JSON_FILE)) {
      const raw = fs.readFileSync(JSON_FILE, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryProjects = parsed;
        return;
      }
    }
    // Write defaults if missing or empty
    memoryProjects = [...INITIAL_PROJECTS];
    fs.writeFileSync(JSON_FILE, JSON.stringify(memoryProjects, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Fallback Store] Error loading projects.json:', err.message);
    memoryProjects = [...INITIAL_PROJECTS];
  }
};

const saveToFile = () => {
  try {
    fs.writeFileSync(JSON_FILE, JSON.stringify(memoryProjects, null, 2), 'utf-8');
  } catch (err) {
    console.error('[Fallback Store] Error saving projects.json:', err.message);
  }
};

// Initialize on import
loadFromFile();

export const getMemoryProjects = () => memoryProjects;

export const setMemoryProjects = (projs) => {
  memoryProjects = projs;
  saveToFile();
};

export const addMemoryProject = (proj) => {
  memoryProjects.unshift(proj);
  saveToFile();
  return proj;
};

export const updateMemoryProject = (id, updates) => {
  const index = memoryProjects.findIndex((p) => p.projectId === id || p._id === id);
  if (index === -1) return null;
  memoryProjects[index] = {
    ...memoryProjects[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  saveToFile();
  return memoryProjects[index];
};

export const deleteMemoryProject = (id) => {
  const index = memoryProjects.findIndex((p) => p.projectId === id || p._id === id);
  if (index === -1) return null;
  const deleted = memoryProjects.splice(index, 1)[0];
  saveToFile();
  return deleted;
};
