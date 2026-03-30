import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "./UserCard";

const UserHero = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function getUsers() {
      try {
        const res = await axios.get("http://localhost:8500/api/users");
        setUsers(res.data);
      } catch (e) {
        console.log(e);
      }
    }

    getUsers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Delete this user?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8500/api/users/${id}`);

      setUsers((prev) => prev.filter((user) => user._id !== id));
    } catch (e) {
      console.log(e);
    }
  };

  const handleUpdate = async (id, updatedData) => {
    try {
      const res = await axios.put(
        `http://localhost:8500/api/users/${id}`,
        updatedData
      );
      
      setUsers((prev) =>
        prev.map((user) =>
          user._id === id ? res.data : user
        )
      );

    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className="h-full bg-[#fffdf9] border border-[#e7e0d6] rounded-xl p-8 flex flex-col">

      {/* hedr */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-[#2f2f2f]">
          Manage Users
        </h1>
        <p className="text-sm text-[#6b645c] mt-1">
          Edit user details or remove accounts
        </p>
      </div>

      {/* the white line to divideee this section */}
      <div className="border-t border-[#e7e0d6] mb-4"></div>

      {/* usr lst */}
      <div className="flex flex-col divide-y divide-[#e7e0d6]">
        {users.map((user) => (
          <UserCard
            key={user._id}
            user={user}
            handleDelete={handleDelete}
            handleUpdate={handleUpdate}
          />
        ))}
      </div>
    </div>
  );
};

export default UserHero;