import multer from 'multer';

// Use memory storage so we can stream or upload directly to Cloudinary
const storage = multer.memoryStorage();

const ALLOWED_MIME_TYPES = [
  // Videos
  'video/mp4',
  'video/webm',
  'video/quicktime', // .mov
  // Thumbnails / Images
  'image/jpeg',
  'image/png',
  'image/webp',
];

const fileFilter = (req, file, cb) => {
  if (ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        `Unsupported file type: ${file.mimetype}. Allowed types: MP4, WebM, QuickTime (.mov), JPEG, PNG, WebP.`
      ),
      false
    );
  }
};

// 250 MB max for direct upload stream (4K video reels)
export const upload = multer({
  storage,
  limits: {
    fileSize: 250 * 1024 * 1024, // 250MB
  },
  fileFilter,
});
