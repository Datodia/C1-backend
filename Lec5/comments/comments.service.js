const commentsModel = require("./comments.model")
const postsModel = require("../posts/posts.model")
const usersModel = require("../users/users.model")

exports.getAllComments = async (req, res) => {
    const filter = {}

    if(req.query.post){
        filter['post'] = req.query.post
    }

    if(req.query.author){
        filter['author'] = req.query.author
    }

    const comments = await commentsModel.find(filter)
        .populate('author', 'fullName')
        .populate('post', 'title')
    res.json(comments)
}

exports.createComment = async (req, res) => {
    const [author, post] = await Promise.all([
        usersModel.exists({_id: req.body.author}),
        postsModel.exists({_id: req.body.post})
    ])
    if(!author || !post){
        return res.status(404).json({
            success: false,
            message: "Author or post not found"
        })
    }

    const newComment = await commentsModel.create({
        content: req.body.content,
        author: req.body.author,
        post: req.body.post
    })

    await postsModel.findByIdAndUpdate(req.body.post, {
        $push: {comments: newComment._id}
    })

    res.status(201).json(newComment)
}

exports.getCommentById = async (req, res) => {
    const id = req.params.id

    const comment = await commentsModel.findById(id).populate('author', 'fullName')
    res.json(comment)
}

exports.deleteCommentById = async (req, res) => {
    const id = req.params.id

    const comment = await commentsModel.findByIdAndDelete(id)
    if(!comment){
        return res.status(404).json({
            success: false,
            message: "Comment not found"
        })
    }

    await postsModel.findByIdAndUpdate(comment.post, {
        $pull: {comments: comment._id}
    })
    res.json(comment)
}

exports.updateCommentById = async (req, res) => {
    const id = req.params.id

    const comment = await commentsModel.findByIdAndUpdate(id, {
        content: req.body.content
    }, {new: true})
    res.json(comment)
}
