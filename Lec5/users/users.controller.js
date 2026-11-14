const { Router } = require("express");
const UsersService = require('./users.service');
const validate = require("../middlewares/validate.middleware");
const CreateUserDto = require("./dto/create-user.dto");
const UpdateUserDto = require("./dto/update-user.dto");
const checkObjectIdInParamsMiddleware = require("../middlewares/check-object-id-in-params.middleware");
const rateLimiter = require("../middlewares/rate-limit.middleware");


const userRouter = new Router()

userRouter.get('/', UsersService.getAllUsers)
userRouter.post('/', rateLimiter({ limit: 3, windowMs: 60 * 1000, blockMs: 5 * 60 * 1000 }), validate(CreateUserDto), UsersService.createUser)
userRouter.get('/:id', checkObjectIdInParamsMiddleware, UsersService.getUserById)
userRouter.delete('/:id',checkObjectIdInParamsMiddleware, UsersService.deleteUserById)
userRouter.put('/:id',checkObjectIdInParamsMiddleware, validate(UpdateUserDto), UsersService.updateUserById)

module.exports = userRouter