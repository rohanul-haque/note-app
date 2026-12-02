import express from "express";
import {
  createNoteController,
  deleteNoteController,
  getMyNotesController,
  getSingleNoteController,
  updateNoteController,
} from "../controllers/noteController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", createNoteController);
router.get("/", getMyNotesController);
router.get("/:id", getSingleNoteController);
router.patch("/:id", updateNoteController);
router.delete("/:id", deleteNoteController);

export default router;
