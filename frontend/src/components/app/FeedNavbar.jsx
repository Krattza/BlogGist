import React, { useEffect } from "react";
import { FiMenu, FiSearch, FiEdit3, FiBell } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const FeedNavbar = ({username}) => {
  const navigate = useNavigate()


  return (
    <nav className="w-full border-b border-gray-200 px-6 py-3 flex justify-between items-center">

      <div className="flex items-center gap-6">

        <h1 onClick={()=> navigate('/')}
          className="text-4xl font-bold"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Medium
        </h1>

    
        <div className="flex text-xl items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
          <FiSearch  className="text-gray-500" />
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none text-xl"
          />
        </div>

      </div>


      <div className="text-xl flex items-center gap-8 text-gray-500">

        <div onClick={()=>navigate('/new-story')} className="flex items-center gap-2 cursor-pointer hover:text-black">
          <FiEdit3 />
          <h4>Write</h4>
        </div>
  

      </div>
    </nav>
  );
};

export default FeedNavbar;