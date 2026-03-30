import express from 'express'
import { registerUser, getAllUsers, getUser, loginUser, getCurrentUser } from '../controllers/userController.js'
import { authMiddleware } from '../middlewares/authMiddleware.js'
import { updateUser, deleteUser } from '../controllers/userController.js'


const router = express.Router()

router.delete('/:id', deleteUser)

router.post('/register', registerUser)

router.post('/login', loginUser)

router.get('/me', authMiddleware, getCurrentUser)

router.get('/', getAllUsers)
router.get('/:id', authMiddleware, getUser)

router.put('/:id', updateUser)

export default router