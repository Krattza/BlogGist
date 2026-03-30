import React, { useEffect, useState } from "react";
import PostHeader from "../../components/app/post/PostHeader";
import PostContent from "../../components/app/post/PostContent";
import axios from "axios";
import { useParams } from "react-router-dom";

const PostPage = () => {
  const [post, setPost] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    async function getPost() {
      try {
        const response = await axios.get(
          `http://127.0.0.1:8500/api/posts/${id}`
        );

        setPost(response.data);
      } catch (e) {
        console.log(e);
      }
    }

    getPost();
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <>
      <PostHeader />
      <PostContent post={post} />
    </>
  );
};

export default PostPage;