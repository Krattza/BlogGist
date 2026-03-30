import Post from "../models/Post.js";

import multer from 'multer';
import imagekit from '../configs/imagekit.js'

const storage = multer.memoryStorage()
const upload = multer({ storage })

export async function getPosts(req, res) {
  try {
    const allPosts = await Post.find().populate('author');
    console.log(allPosts);

    return res.status(200).send(allPosts);
  } catch (e) {
    console.log(e);
  }
}


export async function createPost(req, res) {

  // gotta check for multer stuff 
  // Issue :- multer not detecting the files or something cause frontend has it
  // Resolved!!! :- Reason :- wrong object was calledd that is req.file instead of req.files.

  // console.log("content-type:", req.headers['content-type']);
  // console.log("req.body:", req.body);
  // console.log("req.files:", req.files);           
  // console.log("Number of files:", req.files?.length ?? 0);


  try {
    const { title, content } = req.body;
    const file = req.files[0]; 

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    let coverImageUrl = null;

    if (file) {
      const response = await imagekit.upload({
        file: file.buffer,              
        fileName: file.originalname,    
        folder: "/blog-covers",         
        useUniqueFileName: true,

      });

      coverImageUrl = response.url;
    }

    const newPost = await Post.create({
      title,
      body: content,           
      coverImage: coverImageUrl,
      author: req.id,          
    });

    return res.status(201).json({
      message: "Post created successfully",
      post: newPost,
    });

  } catch (err) {
    console.error("Create post error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function getPostWithId(req, res) {
  try {
    const post = await Post.findById(req.params.id)
      .populate("author", "username");

    if (!post) {
      return res.status(404).send("Post not found");
    }

    res.json({
      title: post.title,
      content: post.body,
      coverImage: post.coverImage,
      author: post.author,
      likes: post.likes,
      commentsCount: post.commentsCount,
      createdAt: post.createdAt
    });

  } catch (e) {
    console.log(e);
    res.status(500).send("Server Error");
  }
}

export async function updateLikeCount(req, res) {
  const postId = req.params.id;
  const userId = req.id;


  console.log(postId)
  console.log(userId)

  try {
    const post = await Post.findById(postId);

    if (!post.likes.includes(userId)) {
      post.likes.push(userId);
    } else {
      post.likes.pull(userId); 
    }

    await post.save();

    res.json(post);

  } catch (e) {
    console.log(e);
    return res.status(500).send("Internal Server Error");
  }
}

export async function updatePost(req, res) {
  try {
    const { title, content } = req.body;

    const updatedPost = await Post.findByIdAndUpdate(
      req.params.id,
      {
        title,
        body: content
      },
       { returnDocument: 'after' }
    );

    if (!updatedPost) {
      return res.status(404).send("Post not found");
    }

    res.json(updatedPost);

  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
}

export async function deletePost(req, res) {
  try {
    const deletedPost = await Post.findByIdAndDelete(req.params.id);

    if (!deletedPost) {
      return res.status(404).send("Post not found");
    }

    res.status(200).json({ message: "Post deleted successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).send("Server Error");
  }
}