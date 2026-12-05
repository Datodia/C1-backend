const express = require('express')
const cors = require('cors')
require('dotenv').config()
const db = require('./config/db')
const userRouter = require('./users/users.controller')
const postRouter = require('./posts/posts.controller')
const commentRouter = require('./comments/comments.controller')
const howItWorksRouter = require('./how-it-works/how-it-works.controller')
const authRouter = require('./auth/auth.controller')
const isAuthMiddleware = require('./middlewares/is-auth.middleware')
const app = express()

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())

app.use('/auth', authRouter)
app.use('/users', userRouter)
app.use('/posts', isAuthMiddleware, postRouter)
app.use('/comments', commentRouter)
app.use('/how-it-works', howItWorksRouter)

db().then(() => {
    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => {
        console.log(`server runngin on http://localhost:${PORT}`)
    })
})