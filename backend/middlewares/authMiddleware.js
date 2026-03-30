import jwt from 'jsonwebtoken'

const secretKey = process.env.SECRET_KEY

export async function authMiddleware(req, res, next) {
    try {

        const token = req.cookies.accessToken

        if(!token) {
            return res.status(401).send('Not Authenticated')
        }

        const decoded = jwt.verify(token, secretKey)

        req.id = decoded.id

        next()

    } catch(e) {
        console.log(e)
        return res.status(401).send('Invalid Token')
    }
} 