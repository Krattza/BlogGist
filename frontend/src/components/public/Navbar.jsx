import React from 'react'
import { useState } from 'react'


const Navbar = ({ setSignInModal,  setSignUpShowModal }) => {

  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b-2 border-black">
      <a href="/" className="text-xl font-semibold text-gray-900">
        Bloggist
      </a>
      <div className="flex items-center gap-6">

        <a href="#our-story" className="text-gray-600 hover:text-gray-900">
          Our Story
        </a>

        <a href="#write" className="text-gray-600 hover:text-gray-900">
          Write
        </a>
        <a onClick={()=> {setSignInModal(true)}} className="text-gray-600 hover:text-gray-900">
          Sign In
        </a>
        <button onClick={() => setSignUpShowModal(true)}
          className="px-4 py-2 bg-black text-white font-medium rounded hover:opacity-90"
        >
          Get Started
        </button>
      </div>
    </nav>

    
  )
}

export default Navbar
