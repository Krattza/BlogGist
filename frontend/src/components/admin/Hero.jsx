import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import PostCards from "./PostCards";

const Hero = () => {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [id, setId] = useState(null);

  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function getPosts() {
      try {
        const response = await axios.get("http://localhost:8500/api/admin/");
        setPosts(response.data);
      } catch (e) {
        console.log(e);
      }
    }
    getPosts();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?",
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8500/api/posts/${id}`);

      setPosts((prev) => prev.filter((post) => post._id !== id));
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <>
      <div className="h-full bg-[#fffdf9] border border-[#e7e0d6] rounded-xl p-8 flex flex-col">
  
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold text-[#2f2f2f]">Manage Posts</h1>
          <p className="text-sm text-[#6b645c] mt-1">
            Review, edit, or delete published content
          </p>
        </div>


 <div className="border-t border-[#e7e0d6] mb-4"></div>

    


        <div className="flex flex-col divide-y divide-[#e7e0d6]">
          {posts.map((post) => (
            <PostCards
              key={post._id}
              id={post._id}
              title={post.title}
              author={post.author.username}
              handleDelete={() => handleDelete(post._id)}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
