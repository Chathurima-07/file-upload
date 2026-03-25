import express from "express";
import Post from "../models/Post.js";

const router = express.Router();


router.post("/", async (req, res) => {
  try {
    const { title, content, coverImage } = req.body;

    const post = new Post({
      title,
      content,
      coverImage,
      author: "userId"
    });

    await post.save();
    res.json(post);

  } catch (err) {
    res.status(500).json({ error: "Post failed" });
  }
});


router.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.json(posts);
});

export default router;