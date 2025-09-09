// src/utils/cloudinary.ts
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();
// Ensure env variables exist
if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    throw new Error("❌ Cloudinary environment variables are missing");
}
// Cloudinary config
cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});
export const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) {
            console.log("❌ No localFilePath provided");
            return null;
        }
        console.log("📤 Uploading to Cloudinary:", localFilePath);
        const result = await cloudinary.uploader.upload(localFilePath, {
            resource_type: "auto",
        });
        console.log("✅ Upload successful:", result.secure_url);
        // Delete local file after upload
        fs.unlinkSync(localFilePath);
        return result;
    }
    catch (error) {
        console.error("❌ Cloudinary upload error:", error);
        // Try to remove local file if upload failed
        if (fs.existsSync(localFilePath)) {
            fs.unlinkSync(localFilePath);
        }
        throw new Error(error?.message || "Cloudinary upload failed");
    }
};
//# sourceMappingURL=cloudinary.js.map