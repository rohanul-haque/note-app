import mongoose from "mongoose";
import Note from "../models/Note.js";

const parsePagination = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

export const createNoteController = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (
      !title ||
      typeof title !== "string" ||
      !title.trim() ||
      !content ||
      typeof content !== "string"
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Title and content are required" });
    }

    await Note.create({
      title: title.trim(),
      content,
      user: req.user._id,
    });

    return res
      .status(201)
      .json({ success: true, message: "Note created successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getMyNotesController = async (req, res) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);
    const filter = { user: req.user._id };

    const [notes, totalItems] = await Promise.all([
      Note.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Note.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page,
      limit,
      data: notes,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getSingleNoteController = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id).lean();
    if (!note) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found" });
    }

    if (
      req.user.role !== "admin" &&
      note.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: you do not own this note",
      });
    }

    return res.status(200).json({ success: true, note });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateNoteController = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id);
    if (!note) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found" });
    }

    if (
      req.user.role !== "admin" &&
      note.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: you do not own this note",
      });
    }

    const { title, content } = req.body;
    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid title" });
      }
      note.title = title.trim();
    }
    if (content !== undefined) {
      if (typeof content !== "string" || !content.trim()) {
        return res
          .status(400)
          .json({ success: false, message: "Invalid content" });
      }
      note.content = content;
    }

    await note.save();
    return res.status(200).json({ success: true, note });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteNoteController = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id);
    if (!note) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found" });
    }

    if (
      req.user.role !== "admin" &&
      note.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: "Forbidden: you do not own this note",
      });
    }

    await note.deleteOne();
    return res.status(204).end();
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const adminGetAllNotesController = async (req, res) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);

    const [notes, totalItems] = await Promise.all([
      Note.find()
        .populate("user", "name email role")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Note.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page,
      limit,
      data: notes,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const adminGetNoteByIdController = async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid note ID" });
    }

    const note = await Note.findById(req.params.id)
      .populate("user", "name email role")
      .lean();
    if (!note) {
      return res
        .status(404)
        .json({ success: false, message: "Note not found" });
    }

    return res.status(200).json({ success: true, note });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
