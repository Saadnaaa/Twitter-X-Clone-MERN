import path from "path";
import express from "express";
import dotenv from "dotenv";
import dns from "dns";
import { v2 as cloudinary } from "cloudinary";
import { connectDB } from "./config/db.js";
import cors from "cors";
import { authRoutes } from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import { userRouter } from "./routes/user.routes.js";
import { tweetRoutes } from "./routes/tweet.routes.js";
import { notificationRoutes } from "./routes/notification.routes.js";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDNIARY_CLOUD_NAME,
  api_key: process.env.CLOUDNIARY_API_KEY,
  api_secret: process.env.CLOUDNIARY_API_SECRET,
});

const app = express();
const PORT = process.env.PORT || 5000;
const __dirname = path.resolve();

app.use(express.json());
app.use(express.json({ limit: "10mb" }));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRoutes);
app.use("/api/user", userRouter);
app.use("/api/tweet", tweetRoutes);
app.use("/api/notification", notificationRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "/frontend/dist")));
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
  });
}

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
