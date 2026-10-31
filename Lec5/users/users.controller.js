const { Router } = require("express");
const UsersService = require('./users.service')


const userRouter = new Router()

userRouter.get('/', UsersService.getAllUsers)
userRouter.post('/', UsersService.createUser)
userRouter.get('/:id', UsersService.getUserById)
userRouter.delete('/:id', UsersService.deleteUserById)
userRouter.put('/:id', UsersService.updateUserById)

module.exports = userRouter