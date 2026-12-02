import mongoose from "mongoose";
import Post from "../models/Post.js";
import User from "../models/User.js";

const parsePagination = (query) => {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit, 10) || 10));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
};

export const createPostController = async (req, res) => {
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

    const post = await Post.create({
      title: title.trim(),
      content,
      user: req.user._id,
    });

    return res.status(201).json({ success: true, data: post });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllPostsController = async (req, res) => {
  try {
    const { page, limit, skip } = parsePagination(req.query);

    const [posts, totalItems] = await Promise.all([
      Post.find()
        .populate("user", "name email")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Post.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      totalItems,
      totalPages: Math.ceil(totalItems / limit),
      currentPage: page,
      limit,
      data: posts,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getUserPostsWithLookupController = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user ID" });
    }

    const { page, limit, skip } = parsePagination(req.query);

    const result = await User.aggregate([
      { $match: { _id: new mongoose.Types.ObjectId(id) } },
      { $project: { password: 0 } },
      {
        $lookup: {
          from: "posts",
          localField: "_id",
          foreignField: "user",
          pipeline: [
            { $sort: { createdAt: -1 } },
            { $skip: skip },
            { $limit: limit },
          ],
          as: "posts",
        },
      },
    ]);

    if (!result.length) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
      k;
    }

    return res.status(200).json({
      success: true,
      currentPage: page,
      limit,
      data: result[0],
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
