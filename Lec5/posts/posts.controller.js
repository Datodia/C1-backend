const { Router } = require("express");
const PostService = require('./posts.service')


const postRouter = new Router()

postRouter.get('/', PostService.getAllPosts)
postRouter.post('/', PostService.createPost)
postRouter.get('/:id', PostService.getPostById)
postRouter.delete('/:id', PostService.deletePostById)
postRouter.put('/:id', PostService.updatePostById)

module.exports = postRouter