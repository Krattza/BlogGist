import React, { useState } from "react";
import WriteNavbar from "../../components/app/write/WriteNavbar";
import WriteHero from "../../components/app/write/WriteHero";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const WritePage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

  const navigate = useNavigate();

  const handlePublish = async () => {
    if (!title.trim() || !content.trim()) {
      alert("Title and content are required");
      return;
    }

    try {
      const formData = new FormData();
      console.log(title);
      console.log(content);
      console.log("IMAGE BEFORE APPEND:", image);

      formData.append("title", title);
      formData.append("content", content);
      formData.append("image", image);
      
 
      for (let pair of formData.entries()) {
        console.log("FORMDATA:", pair[0], pair[1]);
      }

      const { data } = await axios.post(
        "http://localhost:8500/api/posts",
        formData,
        {
          withCredentials: true,
        },
      );

      console.log("Post created:", data);
      navigate("/");
    } catch (err) {
      console.error("Publish error:", err);
      alert("Failed to publish post");
    }
  };

  return (
    <>
      <WriteNavbar handlePublish={handlePublish} />
      <WriteHero
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        image={image}
        setImage={setImage}
      />
    </>
  );
};

export default WritePage;
