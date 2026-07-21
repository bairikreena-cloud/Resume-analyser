import multer, { FileFilterCallback } from "multer";
import { Request } from "express";

// Store file in memory as a buffer
const storage = multer.memoryStorage();

// File type validation
const fileFilter = (req: Request, file: Express.Multer.File, cb: FileFilterCallback) => {
  const allowedMimeTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/msword",
  ];

  const extRegex = /\.(pdf|docx|doc)$/i;

  if (allowedMimeTypes.includes(file.mimetype) || extRegex.test(file.originalname)) {
    cb(null, true);
  } else {
    cb(new Error("Invalid file type. Only PDF and DOCX files are allowed."));
  }
};

// Multer configuration
export const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});
