import React from "react";
import { FiMenu, FiSearch, FiEdit3, FiBell } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const PostHeader = ({username}) => {
  const navigate = useNavigate()
  return (
    <nav className="w-full border-b border-gray-200 px-6 py-3 flex justify-between items-center">

      {/* LEFT SIDE */}
      <div className="flex items-center gap-6">

        {/* Hamburger */}
        <FiMenu className="text-2xl font-light cursor-pointer" />

        {/* Medium Logo */}
        <h1 onClick={()=> navigate('/')}
          className="text-4xl font-bold"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Medium
        </h1>

        {/* Search Bar */}
        <div className="flex text-xl items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
          <FiSearch  className="text-gray-500" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none text-xl"
          />
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="text-xl flex items-center gap-8 text-gray-500">

        {/* Write */}
        <div onClick={()=>navigate('/new-story')} className="flex items-center gap-2 cursor-pointer hover:text-black">
          <FiEdit3 />
          <h4>Write</h4>
        </div>

        {/* Notifications */}
        <FiBell className="cursor-pointer hover:text-black" />

        {/* Profile */}
        <img
          src="data:image/jpeg;base64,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"
          alt="profile"
          className="w-8 h-8 rounded-full object-cover cursor-pointer"
        /> 

        <span className="text-sm text-gray-700 font-bold">Hello {username}</span>

      </div>
    </nav>
  );
};

export default PostHeader;