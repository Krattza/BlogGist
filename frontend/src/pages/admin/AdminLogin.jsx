// AdminLogin.jsx
import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminLogin = ({ setIsAdminLogin }) => {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await axios.post("http://localhost:8500/api/admin/login", data);
      console.log(res.data);
     
      setIsAdminLogin(true)
      navigate("/admin");
    } catch (err) {
      alert("Invalid credentials");
      console.log(err.response?.data);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 border rounded-md shadow">
      <h1 className="text-xl font-semibold mb-4">Admin Login</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <input
          type="email"
          placeholder="Email"
          {...register("email")}
          className="border px-3 py-2 rounded focus:outline-none focus:border-black"
        />
        <input
          type="password"
          placeholder="Password"
          {...register("password")}
          className="border px-3 py-2 rounded focus:outline-none focus:border-black"
        />
        <button className="bg-black text-white py-2 rounded hover:opacity-80 transition">
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;