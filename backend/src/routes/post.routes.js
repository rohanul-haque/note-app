import express from "express";
import {
  createPostController,
  getAllPostsController,
  getUserPostsWithLookupController,
} from "../controllers/postController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/posts", protect, createPostController);
router.get("/posts", getAllPostsController);
router.get("/users/:id/posts", getUserPostsWithLookupController);

export default router;
