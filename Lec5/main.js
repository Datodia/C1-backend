const express = require('express')
const db = require('./config/db')
const userRouter = require('./users/users.controller')
const app = express()

app.use(express.json())

app.get('/', (req, res) => {
    res.send('hello world')
})

app.use('/users', userRouter)

db().then(() => {
    app.listen(3000, () => {
        console.log('server runngin on http://localhost:3000')
    })
})