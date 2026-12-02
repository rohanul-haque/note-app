import express from "express";
import {
  adminGetAllNotesController,
  adminGetNoteByIdController,
  deleteNoteController,
  updateNoteController,
} from "../controllers/noteController.js";
import {
  createUserController,
  deleteUserController,
  getUserByIdController,
  groupUsersByInterestsController,
  listUsersController,
  updateUserController,
} from "../controllers/userController.js";
import { authorizeRoles, protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.use(protect, authorizeRoles("admin"));

// Admin User Management
router.post("/users", createUserController);
router.get("/users", listUsersController);
router.get("/users/:id", getUserByIdController);
router.patch("/users/:id", updateUserController);
router.delete("/users/:id", deleteUserController);

// Admin Note Management
router.get("/admin/notes", adminGetAllNotesController);
router.get("/admin/notes/:id", adminGetNoteByIdController);
router.patch("/admin/notes/:id", updateNoteController);
router.delete("/admin/notes/:id", deleteNoteController);

// Admin Group Users by Interests
router.get("/admin/users/interests", groupUsersByInterestsController);

export default router;
