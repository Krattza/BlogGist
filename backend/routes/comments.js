import express from 'express'
import { authMiddleware } from '../middlewares/authMiddleware.js' 
import {  createComment, getComments } from '../controllers/commentController.js'

const router = express.Router()


// Add comments route
router.post('/:postId', authMiddleware, createComment)
// Show comments route
router.get('/:postId', getComments)

// router.delete('/:postId')

console.log('Came Here')

export default router