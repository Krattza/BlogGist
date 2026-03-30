import React from "react";
import FeedCard from "./FeedCard";
import axios from 'axios'
import {useState, useEffect} from 'react'

const Feed = ({username}) => {

  const [posts, setPosts] = useState([])

  useEffect(() => {
  console.log("Feed mounted");

  async function getAllPosts() {
    console.log("Fetching posts...");

    try {
      const { data } = await axios.get(
        "http://localhost:8500/api/posts",
        { withCredentials: true }
        
      );
      console.log("Posts received:", data);
      console.log(data.author)
      setPosts(data);
    } catch (error) {
      console.log("Axios error:", error);
    }
  }

  getAllPosts();
}, []);

  return (
    <div className="px-8 py-8 flex flex-col">
      {posts.map((post)=> (
        <FeedCard username={username} key={post._id} post={ post } />
      ))}
    </div>
  );
};

export default Feed;