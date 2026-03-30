import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaHeart } from "react-icons/fa";
import { useParams } from "react-router-dom";
import CommentSection from "./CommentSection";

const PostContent = ({ post }) => {
  const [refreshComments, setRefreshComments] = useState(false);
  const [allComments, setAllComments] = useState([]);

  const { id } = useParams();
  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    async function getComments() {
      try {
        const response = await axios.get(
          `http://localhost:8500/api/comments/${id}`
        );
        setAllComments(response.data);
      } catch (e) {
        console.log(e);
      }
    }

    getComments();
  }, [refreshComments, id]);

  async function onSubmit(data) {
    try {
      await axios.post(
        `http://localhost:8500/api/comments/${id}`,
        { content: data.comment },
        { withCredentials: true }
      );

      reset();
      setRefreshComments((prev) => !prev);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div className="min-h-screen bg-white flex justify-center">
      <div className="w-full max-w-3xl px-6 py-10">

      
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-gray-900 mb-6">
          {post.title}
        </h1>

        <br></br>

        
        <img src={post.coverImage || 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwLFIaQv2p2WIesg-XPCBUlC7XZprR48ctDQ&s'}
        className='w-full max-w-3xl mx-auto aspect-video object-cover rounded-lg'
        ></img>

        <br></br>

        <p className="text-lg md:text-xl leading-relaxed text-gray-700 whitespace-pre-line">
          {post.content}
        </p>

        
        <div className="flex items-center gap-2 mt-10 mb-16">
          <button className="flex items-center gap-2 text-gray-500 hover:text-pink-500 transition">
            <FaHeart className="text-lg" />
            <span className="text-sm">
              {post.likes?.length || 0} Likes
            </span>
          </button>
        </div>

          <CommentSection id= { id } />

        </div>
      </div>
   
  );
};

export default PostContent;