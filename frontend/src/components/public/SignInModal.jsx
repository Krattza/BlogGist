import axios from "axios";
import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";


const SignInModal = ({ setSignInModal, setIsLoggedIn }) => {
  const { register, handleSubmit } = useForm();

  const navigate = useNavigate

  const onSubmit = async (data) => {
    try {
      const response = await axios.post(
        "http://localhost:8500/api/users/login",
        {
          email: data.email,
          password: data.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        },
      );
      if (response.status === 200) {
        setIsLoggedIn(true)
        navigate('/')
      }

    } catch (e) {
      console.log(e.response?.data || e.message);
    }
  };

  return (
    <>
      <div className="bg-white w-[420] h-auto p-8 flex flex-col gap-8 relative">
        <button
          onClick={() => {
            setSignInModal(false);
          }}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-lg"
        >
          ✕
        </button>
        <h1 className="text-center font-semibold text-2xl">Welcome Back</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8">
          <input
            {...register("email", { required: true })}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
            type="email"
            placeholder="Email"
          ></input>

          <input
            {...register("password", { required: true })}
            className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
            type="password"
            placeholder="Password"
          ></input>

          <button
            className="border border-black bg-black text-white px-4 py-2 rounded-md hover:bg-black/90"
            type="submit"
          >
            Sign In
          </button>
        </form>
      </div>
    </>
  );
};

export default SignInModal;
