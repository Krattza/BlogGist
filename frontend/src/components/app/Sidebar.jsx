import React from "react";
import {
  FiHome,
  FiBookmark,
  FiUser,
  FiFileText,
  FiBarChart2,
  FiUserPlus
} from "react-icons/fi";

const Sidebar = () => {
  return (
    <aside className="w-64 h-full border-r border-gray-200 px-6 py-6 flex flex-col gap-10">

      <div className="flex flex-col gap-7 text-lg font-medium">

        <div className="flex items-center gap-4 text-gray-700 cursor-pointer hover:text-black">
          <FiHome className="text-xl"/>
          <span>Home</span>
        </div>

        <div className="flex items-center gap-4 text-gray-700 cursor-pointer hover:text-black">
          <FiBookmark className="text-xl"/>
          <span>Library</span>
        </div>

        <div className="flex items-center gap-4 text-gray-700 cursor-pointer hover:text-black">
          <FiUser className="text-xl"/>
          <span>Profile</span>
        </div>

        <div className="flex items-center gap-4 text-gray-700 cursor-pointer hover:text-black">
          <FiFileText className="text-xl"/>
          <span>Stories</span>
        </div>

        <div className="flex items-center gap-4 text-gray-700 cursor-pointer hover:text-black">
          <FiBarChart2 className="text-xl"/>
          <span>Stats</span>
        </div>

      </div>

     
      <div className="flex flex-col gap-3 text-gray-600 text-sm">

        <div className="flex items-start gap-3">
          <FiUserPlus className="mt-1 text-base"/>
          <p>
            Find authors and publications to follow.
          </p>
        </div>

        <span className="underline cursor-pointer hover:text-black">
          See suggestions
        </span>

      </div>

    </aside>
  );
};

export default Sidebar;