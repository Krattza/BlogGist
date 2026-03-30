import express from 'express'
import { checkAdminCredentials, getAllPosts } from '../controllers/adminController.js'

const router = express.Router()

router.get('/', getAllPosts)
router.post("/login", checkAdminCredentials);

export default router