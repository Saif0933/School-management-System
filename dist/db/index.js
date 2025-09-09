// src/config/db.ts
import mongoose from "mongoose";
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URL || "mongodb+srv://saif093348:Saif%40123@cluster0.daj4fah.mongodb.net";
        if (!mongoURI) {
            throw new Error("MONGODB_URL is not defined in environment variables");
        }
        const connectionInstance = await mongoose.connect(mongoURI);
        console.log(`✅ MongoDB connected: ${connectionInstance.connection.host}`);
    }
    catch (error) {
        console.error("❌ MongoDB connection error:", error);
        process.exit(1); // Exit process with failure
    }
};
export default connectDB;
//# sourceMappingURL=index.js.map