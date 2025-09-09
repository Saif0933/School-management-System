// src/config/multer.ts

import multer, { type StorageEngine } from "multer";
import fs from "fs";
import path from "path";
import { type Request } from "express";

// Define absolute path for temp directory
const tempDir: string = path.resolve("public/temp");

// Automatically create folder if it doesn't exist
if (!fs.existsSync(tempDir)) {
  fs.mkdirSync(tempDir, { recursive: true });
}

const storage: StorageEngine = multer.diskStorage({
  destination: (req: Request, file, cb) => {
    cb(null, tempDir);
  },
  filename: (req: Request, file, cb) => {
    const safeName = file.originalname.replace(/\s+/g, "_");
    cb(null, `${Date.now()}-${safeName}`);
  },
});

// Multer upload instance
export const upload = multer({ storage });
