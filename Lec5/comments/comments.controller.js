const { Router } = require("express");
const CommentService = require('./comments.service')
const validate = require("../middlewares/validate.middleware");
const CreateCommentDto = require("./dto/create-comment.dto");
const UpdateCommentDto = require("./dto/update-comment.dto");
const checkObjectIdInParamsMiddleware = require("../middlewares/check-object-id-in-params.middleware");
const rateLimiter = require("../middlewares/rate-limit.middleware");
const isAuthMiddleware = require("../middlewares/is-auth.middleware");


const commentRouter = new Router()

// 5 comments per minute, then blocked for 15 minutes
const createCommentLimiter = rateLimiter({ limit: 5, windowMs: 60 * 1000, blockMs: 15 * 60 * 1000 })

commentRouter.get('/', CommentService.getAllComments)
commentRouter.post('/', isAuthMiddleware, createCommentLimiter, validate(CreateCommentDto), CommentService.createComment)
commentRouter.get('/:id', checkObjectIdInParamsMiddleware, CommentService.getCommentById)
commentRouter.delete('/:id', isAuthMiddleware, checkObjectIdInParamsMiddleware, CommentService.deleteCommentById)
commentRouter.put('/:id', isAuthMiddleware, checkObjectIdInParamsMiddleware, validate(UpdateCommentDto), CommentService.updateCommentById)

module.exports = commentRouter
