const { Router } = require("express");
const PostService = require('./posts.service')
const validate = require("../middlewares/validate.middleware");
const CreatePostDto = require("./dto/create-post.dto");
const UpdatePostDto = require("./dto/update-post.dto");
const ReactPostDto = require("./dto/react-post.dto");
const rateLimiter = require("../middlewares/rate-limit.middleware");
const uploadImages = require("../middlewares/upload.middleware");
const checkObjectIdInParamsMiddleware = require("../middlewares/check-object-id-in-params.middleware");


const postRouter = new Router()

// 5 posts per minute, then blocked for 15 minutes
const createPostLimiter = rateLimiter({ limit: 5, windowMs: 60 * 1000, blockMs: 15 * 60 * 1000 })

postRouter.get('/', PostService.getAllPosts)
postRouter.post('/', createPostLimiter, uploadImages, validate(CreatePostDto), PostService.createPost)
postRouter.get('/:id', checkObjectIdInParamsMiddleware, PostService.getPostById)
postRouter.delete('/:id', checkObjectIdInParamsMiddleware, PostService.deletePostById)
postRouter.post('/:id/reactions', checkObjectIdInParamsMiddleware, validate(ReactPostDto), PostService.reactToPost)
postRouter.put('/:id', checkObjectIdInParamsMiddleware, validate(UpdatePostDto), PostService.updatePostById)

module.exports = postRouter
