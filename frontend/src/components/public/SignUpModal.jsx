import React from "react";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from 'axios'
import { useNavigate } from "react-router-dom";

const SignUpModal = ({ setSignUpShowModal, setIsLoggedIn }) => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const [userData, setUserData] = useState() 
  const navigate = useNavigate()

  const password = watch("password");

  const onSubmit = async (data) => {
    
    try {
      const  response  = await axios.post('http://localhost:8500/api/users/register', {
        username: data.username,
        email: data.email,
        password: data.password
      }, {
        headers: {
          'Content-Type': 'application/json'
        },
        withCredentials: true
      })

      

      
      console.log(response.data) 

      setIsLoggedIn(true)
      navigate('/')

    } catch (e)  {
      console.log({'Status': e.response?.status})
      console.log({'Message': e.response?.data})
    }
    
  };

  
  return (
    <div className="bg-white w-[420px] rounded-lg p-8 shadow-xl relative">
     
      <button
        onClick={() => {
          setSignUpShowModal(false);
        }}
        className="absolute top-4 right-4 text-gray-500 hover:text-black text-lg"
      >
        ✕
      </button>

   
      <h2 className="text-2xl font-semibold text-center mb-6">Join Medium</h2>
     

      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register("username", { required: true })}
          type="text"
          placeholder="Username"
          className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
        />

        <input
          {...register("email", { required: true })}
          type="email"
          placeholder="Email"
          className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
        />

        <input
          {...register("password", { required: true })}
          type="password"
          placeholder="Password"
          className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
        />

        <input
          {...register("confirmPassword", {
            required: true,
            validate: (value) => value === password || "Passwords do not match",
          })}
          type="password"
          placeholder="Confirm Password"
          className="border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
        />

        {errors.confirmPassword && console.log('Passwords do not match')}

        <button type='submit' className="bg-black text-white py-2 rounded-full hover:bg-gray-900">
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUpModal;
