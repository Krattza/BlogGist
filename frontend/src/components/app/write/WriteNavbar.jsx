import React from "react";
import { FiMenu, FiSearch, FiEdit3, FiBell } from "react-icons/fi";
import { useNavigate } from "react-router-dom";


const WriteNavbar = ({handlePublish}) => {

  const navigate = useNavigate()  
  
  return (
    <nav className="w-full border-b border-gray-200 px-6 py-3 flex justify-between items-center">

      
      <div className="flex items-center gap-6">

        
        <h1 onClick={()=> navigate('/')}
          className="text-4xl font-bold cursor-pointer"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Medium
        </h1>

      </div>

      
      <div className="text-xl flex items-center gap-8 text-gray-500">

        
        <button onClick={handlePublish} className="text-sm text-black cursor-pointer font-semibold bg-green-300 px-4 py-2 rounded-3xl">Publish</button>

        
      </div>
    </nav>
  );
};

export default WriteNavbar;