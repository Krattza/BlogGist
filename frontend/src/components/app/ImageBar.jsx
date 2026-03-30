import React from "react";

const ImageBar = () => {
  return (
    <>
      <div
        className="hidden backdrop-blur-sm bg-white/60 md:flex items-center justify-center p-6"
        style={{
          backgroundImage:
            "url('https://static.vecteezy.com/system/resources/previews/003/695/689/non_2x/pattern-on-white-isolated-background-with-icons-on-the-theme-of-vacation-and-travel-free-vector.jpg')",
          backgroundRepeat: "repeat",
          backgroundSize: "200px", // adjust density
        }}
      >
        <p className="text-gray-700 text-5xl font-extrabold text-center max-w-xs">
          “A reader lives a thousand lives before he dies.”
        </p>
      </div>
    </>
  );
};

export default ImageBar;
