const multer = require("multer");
const path = require("path");
const crypto = require("crypto");

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ALLOWED_MIME_TYPES = ["application/pdf"];

/**
 * Configure where and how uploaded files are stored.
 */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../../uploads"));
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname);
    const fileName = `${crypto.randomUUID()}${extension}`;

    cb(null, fileName);
  },
});

/**
 * Validate uploaded file.
 */
const fileFilter = (req, file, cb) => {
  if (!ALLOWED_MIME_TYPES.includes(file.mimetype)) {
    return cb(new Error("Only PDF files are allowed"), false);
  }

  cb(null, true);
};

/**
 * Multer middleware
 */
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: MAX_FILE_SIZE,
  },
});

module.exports = upload;