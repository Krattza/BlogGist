import React from "react";

const Hero = ( { setSignUpShowModal }) => {
  return (
    <main className="w-full px-8 py-12 min-h-screen flex items-center justify-center border-b-2 border-black">
      
      <div className="w-full max-w-7xl flex flex-col md:flex-row">

      
        <div className="md:w-[65%] w-full flex flex-col justify-center px-10 py-16 space-y-6">
          <h1 className="text-5xl font-bold leading-tight">
            Human Stories And Ideas
          </h1>

          <h3 className="text-lg text-gray-600 max-w-xl">
            A place to read, write, and deepen your understanding
          </h3>

          <button onClick={()=> (setSignUpShowModal(true))} className="w-fit px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition">
            Start Reading
          </button>
        </div>

      
        <div
          className="md:w-[35%] w-full min-h-[400px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66')",
          }}
        ></div>

      </div>
    </main>
  );
};

export default Hero;