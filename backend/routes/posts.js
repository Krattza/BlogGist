import express from 'express'
const router = express.Router()
import {getPosts, createPost, deletePost, getPostWithId, updateLikeCount, updatePost} from '../controllers/postController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import upload  from "../middlewares/upload.js";


router.get('/', getPosts)

router.get('/:id', getPostWithId)

router.post('/:id/likes', authMiddleware, updateLikeCount)

router.post('/', upload.any(), authMiddleware, createPost)

router.put('/:id', updatePost)

router.delete('/:id', deletePost)

export default router