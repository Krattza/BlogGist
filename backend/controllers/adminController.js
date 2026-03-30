import Post from "../models/Post.js";

export async function getAllPosts(req, res) {
    const response = await Post.find().select('_id title author').populate('author', 'username')
    res.send(response)
}

export async function checkAdminCredentials(req, res) {
  const { email, password } = req.body;

  
  const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
  const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    
    res.status(200).json({ message: "Admin authenticated" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
}