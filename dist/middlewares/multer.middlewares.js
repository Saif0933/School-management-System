// src/config/multer.ts
import multer, {} from "multer";
import fs from "fs";
import path from "path";
import {} from "express";
// Define absolute path for temp directory
const tempDir = path.resolve("public/temp");
// Automatically create folder if it doesn't exist
if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
}
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, tempDir);
    },
    filename: (req, file, cb) => {
        const safeName = file.originalname.replace(/\s+/g, "_");
        cb(null, `${Date.now()}-${safeName}`);
    },
});
// Multer upload instance
export const upload = multer({ storage });
//# sourceMappingURL=multer.middlewares.js.map