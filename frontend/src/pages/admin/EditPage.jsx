import axios from 'axios'
import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'

const EditPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm()

  // 🔹 Fetch existing post
  useEffect(() => {
    async function getPostById() {
      try {
        const res = await axios.get(`http://localhost:8500/api/posts/${id}`)

     
        reset({
          title: res.data.title,
          content: res.data.content
        })

        
      } catch (e) {
        console.log(e)
      }
    }

    getPostById()
  }, [id, reset])


  const onSubmit = async (data) => {
  try {
    await axios.put(`http://localhost:8500/api/posts/${id}`, data)

    alert("Post updated successfully")

    navigate('/admin')
  } catch (err) {
    console.log(err)
  }
}

  return (
    <div className='max-w-2xl mx-auto mt-10 flex flex-col gap-6'>

      <h1 className='text-xl font-semibold'>Edit Post</h1>

      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>

        <div>
          <input
            type="text"
            placeholder='Post Title'
            {...register('title', { required: "Title is required" })}
            className='w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-black'
          />
          {errors.title && (
            <p className='text-red-500 text-[13px] mt-1'>
              {errors.title.message}
            </p>
          )}
        </div>

       
        <div>
          <textarea
            placeholder='Write your content...'
            {...register('content', { required: "Content is required" })}
            className='w-full border border-gray-300 rounded-md px-3 py-2 h-40 resize-none focus:outline-none focus:border-black'
          />
          {errors.content && (
            <p className='text-red-500 text-[13px] mt-1'>
              {errors.content.message}
            </p>
          )}
        </div>

      
        <button
          type="submit"
          className='bg-black text-white py-2 rounded-md hover:opacity-80 transition'
        >
          Save Changes
        </button>

      </form>
    </div>
  )
}

export default EditPage