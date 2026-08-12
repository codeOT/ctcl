import mongoose, { Schema } from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    url: { type: String, required: true },
    thumbnail: { type: String, default: "" },
    caption: { type: String, maxlength: 200, default: "" },
    author: { type: Schema.Types.ObjectId, required: true, ref: "users" },
  },
  { timestamps: { createdAt: "publishedAt" } }
);

const videoModel =
  mongoose.models.videos || mongoose.model("videos", videoSchema);

export default videoModel;
