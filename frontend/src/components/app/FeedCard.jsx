import {
  FiHeart,
  FiMessageCircle,
  FiBookmark,
  FiThumbsDown,
} from "react-icons/fi";

import { FaHeart } from "react-icons/fa";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from 'react-router-dom'

const FeedCard = ({ post }) => {

  const navigate = useNavigate()

  function getTimeAgo(dateString) {
    const createdAt = new Date(dateString);
    const now = new Date();

    const diffMs = now - createdAt;

    const seconds = Math.floor(diffMs / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }

  const createdAt = getTimeAgo(post.createdAt);

  const [likes, setLikes] = useState(post.likes || []);
  const [isLiked, setIsLiked] = useState(false);
  const [user, setUser] = useState('');

  // setUser('69b902f27408a89aec10a933')
//   useEffect(() => {
//   async function fetchCurrentUser() {
//     try {
//       const res = await axios.get("http://localhost:8500/api/users/me", {
//         withCredentials: true,
//       });
//       console.log(res.data)
//       setUser(res.data.);
//     } catch (err) {
//       console.log("Not logged in or error", err);
//     }
//   }
//   fetchCurrentUser();
  
// }, []);


  useEffect(() => {
    if (user?._id && Array.isArray(likes)) {
      setIsLiked(likes.includes(user._id));
    }
  }, [user, likes]);


  useEffect(() => {
    setLikes(post.likes || []);
  }, [post.likes]);

  async function handleLikes(postId) {
    try {
      const response = await axios.post(
        `http://localhost:8500/api/posts/${postId}/likes`,
        {},
        { withCredentials: true }
      );

      const updatedLikes = response.data.likes; // backend must return the new array

      setLikes(updatedLikes);
      setIsLiked(updatedLikes.includes(user?._id)); // toggle UI instantly after backend response
      // setIsLiked(prev => !prev)
      
    } catch (e) {
      console.error("Like error:", e);
      // Optional: you can revert the UI here if you want optimistic updates later
    }
  }

  return (
    <div className="w-full border-b border-gray-200 py-6 grid grid-cols-[80%_20%] gap-6">
      <div className="flex flex-col justify-between">
        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-semibold text-gray-600">{post.author?.username || "Unknown"}</h4>

          <h2 onClick={()=> navigate(`/post/${post._id}`)} className="text-3xl font-bold cursor-pointer">{post.title}</h2>

          <p className="text-gray-500 text-[16px] font-semibold">{post.body.slice(0, 64)}...</p>
        </div>

        <div className="flex justify-between items-center mt-4 text-gray-500 text-sm">
          <div className="flex items-center gap-4">
            <span className="font-semibold text-lg">{createdAt}</span>

            <div className="font-semibold text-lg flex items-center gap-1">
              <FaHeart
                onClick={() => {
                  handleLikes(post._id);
                }}
                className={`cursor-pointer transition ${
                  isLiked ? "text-pink-500" : "text-gray-300"
                }`}
              />
          
              <span>{likes.length}</span>
            </div>

            <div className="font-semibold text-lg flex items-center gap-1">
              <FiMessageCircle />
              <span>{post.commentsCount || 0}</span>
            </div>
          </div>


        </div>
      </div>

      <div className="w-full h-28">
        <img
          src={post.coverImage || "https://picsum.photos/300/200"}
          alt="post"
          className="w-full h-full object-cover rounded-md"
        />
      </div>
    </div>
  );
};

export default FeedCard;