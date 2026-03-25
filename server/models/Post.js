import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: String,
  content: String,
  coverImage: {
    type: String,
    default: null
  },
  author: String
}, { timestamps: true });

export default mongoose.model("Post", postSchema);