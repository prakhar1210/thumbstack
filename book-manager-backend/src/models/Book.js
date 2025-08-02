import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    title: String,
    author: String,
    tags: [String],
    status: {
      type: String,
      enum: ["want_to_read", "reading", "completed"],
      default: "want_to_read",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);
