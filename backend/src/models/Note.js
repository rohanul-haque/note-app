import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Content is required"],
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "User is required"],
    },
  },
  { timestamps: true },
);

noteSchema.index({ user: 1, createdAt: -1 });
noteSchema.index({ createdAt: -1 });

const Note = mongoose.models.Note || mongoose.model("Note", noteSchema);
export default Note;
