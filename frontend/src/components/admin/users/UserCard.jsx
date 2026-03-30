import axios from "axios";
import React, { useState } from "react";

const UserCard = ({ user, handleDelete, handleUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);

  const handleSave = async () => {
    await handleUpdate(user._id, { username, email });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setUsername(user.username);
    setEmail(user.email);
    setIsEditing(false);
  };

  return (
    <div className="py-4 flex justify-between items-center group">

      <div className="flex flex-col">
        {isEditing ? (
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mb-1 px-3 py-1.5 border border-[#e7e0d6] rounded-md bg-[#fffdf9] text-[14px]"
          />
        ) : (
          <h2 className="text-[15px] font-medium text-[#2f2f2f] group-hover:text-[#6a7f5b] transition">
            {user.username}
          </h2>
        )}

        {isEditing ? (
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-3 py-1.5 border border-[#e7e0d6] rounded-md bg-[#fffdf9] text-[13px]"
          />
        ) : (
          <p className="text-[13px] text-[#6b645c] mt-1">
            {user.email}
          </p>
        )}
      </div>

  
      <div className="flex items-center gap-4 text-[13px]">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="text-[#6a7f5b] hover:text-[#556b4e] transition"
            >
              Save
            </button>

            <button
              onClick={handleCancel}
              className="text-[#9c948a] hover:text-[#2f2f2f] transition"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="text-[#9c948a] hover:text-[#2f2f2f] transition"
            >
              Edit
            </button>

            <button
              onClick={() => handleDelete(user._id)}
              className="text-[#c26d4f] hover:text-[#a5553a] transition"
            >
              Delete
            </button>
          </>
        )}
      </div>

    </div>
  );
};

export default UserCard;
