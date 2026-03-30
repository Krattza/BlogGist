import express from 'express'
import 'dotenv/config'
import users from  './routes/users.js'
import posts from './routes/posts.js'
import admin from './routes/admin.js'
import comments from './routes/comments.js'
import checkConnection from './configs/db.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'

const app = express()
const PORT = process.env.PORT


app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}))

// Middlewaresssssssssss
app.use(express.json())
app.use(cookieParser())


// Endpoointts

app.use('/api/posts', posts) 



app.use('/api/admin', admin)
app.use('/api/users', users)
app.use('/api/comments', comments)


app.listen(8500, (req,res)=> {
    checkConnection()
    console.log(`Server is running at PORT ${PORT}`)
})