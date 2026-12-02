import express from "express";
import adminRoutes from "./admin.routes.js";
import authRoutes from "./auth.routes.js";
import noteRoutes from "./note.routes.js";
import postRoutes from "./post.routes.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/notes", noteRoutes);
router.use("/", postRoutes);
router.use("/", adminRoutes);

export default router;
