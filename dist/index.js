import mongoose from "mongoose";
import dotenv from "dotenv";
import app from "./app.js";
import globalErrorHandler from "./middlewares/error.middlewares.js";
import connectDB from "./db/index.js";
dotenv.config();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "";
// Health Check Route
app.get("/", (req, res) => {
    res.send("🚀 School Management System API is running.");
});
app.use(globalErrorHandler);
// Connect to MongoDB and start the server
connectDB()
    .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => {
        console.log(`🚀 Server running at http://localhost:${PORT}`);
    });
})
    .catch((error) => {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1);
});
//# sourceMappingURL=index.js.map