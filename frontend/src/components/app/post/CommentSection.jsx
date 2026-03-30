import React from 'react'
import { useForm } from "react-hook-form";
import axios from "axios";
import { useEffect, useState } from "react";
import CommentCard from './CommentCard';

const CommentSection = ({ id }) => {

const [refreshComments, setRefreshComments] = useState(false);
  const [allComments, setAllComments] = useState([]);

  const { register, handleSubmit, reset } = useForm();

  useEffect(() => {
    async function getComments() {
      try {
        const response = await axios.get(
          `http://localhost:8500/api/comments/${id}`
        );
        setAllComments(response.data);
      } catch (e) {
        console.log(e);
      }
    }

    getComments();
  }, [refreshComments, id]);

  async function onSubmit(data) {
    try {
      await axios.post(
        `http://localhost:8500/api/comments/${id}`,
        { content: data.comment },
        { withCredentials: true }
      );

      reset();
      setRefreshComments((prev) => !prev);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <>
        <div className="pt-10  mb-4 py-4 px-8">

          <h2 className="text-xl font-semibold mb-6 text-gray-800">
            Responses ({allComments.length})
          </h2>

          
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mb-8"
          >
            <textarea
              {...register("comment", { required: true })}
              placeholder="Write a response..."
              className="w-full resize-none outline-none text-gray-700 placeholder:text-gray-400 border-b pb-2"
              rows={3}
            />

            <div className="flex justify-end mt-3">
              <button
                type="submit"
                className="bg-black text-white px-5 py-1.5 rounded-full text-sm hover:opacity-90"
              >
                Respond
              </button>
            </div>
          </form>
         </div> 

         <CommentCard allComments={allComments} id={id}/>
    </>
  )
}

export default CommentSection