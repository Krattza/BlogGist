import React from "react";
import { FiImage } from "react-icons/fi";

const WriteHero = ({ title, setTitle, content, setContent, image, setImage }) => {
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
    }
  };

  return (
    <>
      <div className="min-h-screen flex justify-center">
        <div className="w-full max-w-3xl px-6 py-10">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Title"
            className="w-full text-5xl font-bold outline-none bg-transparent placeholder:text-gray-400 mb-6"
          />

          <label className="cursor-pointer inline-flex items-center gap-3 text-gray-500 hover:text-black mb-6">
            <FiImage size={22} />
            <span>Add cover image</span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>

          {/* Show selected filename */}
          {image && (
            <div className="mb-4 text-sm text-gray-600">
              Selected: <span className="font-medium">{image.name}</span>
            </div>
          )}

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Tell your story..."
            className="w-full min-h-[70vh] resize-none outline-none bg-transparent text-xl leading-relaxed placeholder:text-gray-400"
          />
        </div>
      </div>
    </>
  );
};

export default WriteHero;