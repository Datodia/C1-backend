const { isValidObjectId } = require("mongoose")
const postModel = require("./posts.model")
const usersModel = require("../users/users.model")
const commentsModel = require("../comments/comments.model")

exports.getAllPosts = async (req, res) => {
    const posts = await postModel.find()
        .populate('author', 'fullName')
        .populate({
            path: 'comments',
            select: 'content author createdAt',
            populate: { path: 'author', select: 'fullName' }
        })
    res.json(posts)
}

exports.createPost = async (req, res) => {
    if(!req.body || !req.body?.title || !req.body?.desc || !req.body.author){
        return res.status(400).json({
            success: false,
            message: "title desc and author is requied"
        })
    }
    const newPost = await postModel.create({
        title: req.body.title,
        desc: req.body.desc,
        author: req.body.author
    })

    const resp = await usersModel.findByIdAndUpdate(req.body.author, {
        $push: {posts: newPost._id}
    }, {new: true})

    res.status(201).json(newPost)
}

exports.getPostById =  async (req, res) => {
    const id = req.params.id
    if(!isValidObjectId(id)){
        return res.status(400).json({
            success: false,
            message: "Wrong Id provided"
        })
    }

    const post = await postModel.findById(id)
        .populate('author', 'fullName')
        .populate({
            path: 'comments',
            select: 'content author createdAt',
            populate: { path: 'author', select: 'fullName' }
        })
    res.json(post)
}

exports.deletePostById =  async (req, res) => {
    const id = req.params.id
    if(!isValidObjectId(id)){
        return res.status(400).json({
            success: false,
            message: "Wrong Id provided"
        })
    }

    const post = await postModel.findByIdAndDelete(id)
    await usersModel.findByIdAndUpdate(post.author, {
        $pull: {posts: post._id}
    }, {new: true})
    await commentsModel.deleteMany({post: post._id})
    res.json(post)
}

exports.updatePostById =  async (req, res) => {
    const id = req.params.id
    if(!isValidObjectId(id)){
        return res.status(400).json({
            success: false,
            message: "Wrong Id provided"
        })
    }

    const post = await postModel.findByIdAndUpdate(id, req.body, {new: true})
    res.json(post)
}