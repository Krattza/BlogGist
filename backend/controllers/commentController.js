import Comment from "../models/Comments.js";
import Post from "../models/Post.js";

// Remeber: - req.id is comming from authMiddleWare (Note for myself cause i tend to forgt lol)

export async function createComment(req, res) {
  try {
    const postId = req.params.postId;
    const { content } = req.body;

    if (!content) {
      return res.status(400).send("Content required");
    }

    const newComment = await Comment.create({
      content,
      author: req.id, 
      post: postId,
    });

    await Post.findByIdAndUpdate(
      postId,
      { $inc: { commentsCount: 1 } }
    );

    res.status(201).json(newComment);
  } catch (e) {
    console.log(e);
    res.status(500).send("Server Error");
  }
}

export async function getComments(req, res) {
  try {
    const postId = req.params.postId;

    const comments = await Comment.find({ post: postId })
      .populate("author", "username")
      .sort({ createdAt: -1 });

    res.json(comments);
  } catch (e) {
    console.log(e);
    res.status(500).send("Server Error");
  }
}