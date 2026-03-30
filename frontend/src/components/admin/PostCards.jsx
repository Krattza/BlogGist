import React from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";

const PostCards = ({ id, title, author, handleDelete }) => {
  const navigate = useNavigate();

  return (
    <div className="py-4 flex justify-between items-center group">

  {/* Left Content */}
  <div className="flex flex-col">
    <h2 className="text-[15px] font-medium text-[#2f2f2f] group-hover:text-[#6a7f5b] transition">
      {title}
    </h2>
    <p className="text-[13px] text-[#6b645c] mt-1">
      by {author}
    </p>
  </div>

  {/* Actions */}
  <div className="flex items-center gap-4 text-[13px]">
    <button
      onClick={() => navigate(`/admin/edit/${id}`)}
      className="text-[#9c948a] hover:text-[#2f2f2f] transition"
    >
      Edit
    </button>

    <button
      onClick={handleDelete}
      className="text-[#c26d4f] hover:text-[#a5553a] transition"
    >
      Delete
    </button>
  </div>

</div>
  );
};

export default PostCards;
