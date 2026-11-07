const { Router } = require("express");
const CommentService = require('./comments.service')


const commentRouter = new Router()

commentRouter.get('/', CommentService.getAllComments)
commentRouter.post('/', CommentService.createComment)
commentRouter.get('/:id', CommentService.getCommentById)
commentRouter.delete('/:id', CommentService.deleteCommentById)
commentRouter.put('/:id', CommentService.updateCommentById)

module.exports = commentRouter
