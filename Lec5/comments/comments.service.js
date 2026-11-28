const commentsModel = require("./comments.model")
const postsModel = require("../posts/posts.model")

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
    // author always comes from the JWT, never from the body
    const post = await postsModel.exists({_id: req.body.post})
    if(!post){
        return res.status(404).json({
            success: false,
            message: "Post not found"
        })
    }

    const newComment = await commentsModel.create({
        content: req.body.content,
        author: req.userId,
        post: req.body.post
    })

    await postsModel.findByIdAndUpdate(req.body.post, {
        $push: {comments: newComment._id}
    })

    await newComment.populate('author', 'fullName')
    res.status(201).json(newComment)
}

exports.getCommentById = async (req, res) => {
    const id = req.params.id

    const comment = await commentsModel.findById(id).populate('author', 'fullName')
    res.json(comment)
}

exports.deleteCommentById = async (req, res) => {
    const id = req.params.id

    const comment = await commentsModel.findOneAndDelete({_id: id, author: req.userId})
    if(!comment){
        return res.status(404).json({
            success: false,
            message: "Comment not found or you are not its author"
        })
    }

    await postsModel.findByIdAndUpdate(comment.post, {
        $pull: {comments: comment._id}
    })
    res.json(comment)
}

exports.updateCommentById = async (req, res) => {
    const id = req.params.id

    const comment = await commentsModel.findOneAndUpdate({_id: id, author: req.userId}, {
        content: req.body.content
    }, {new: true}).populate('author', 'fullName')
    if(!comment){
        return res.status(404).json({
            success: false,
            message: "Comment not found or you are not its author"
        })
    }
    res.json(comment)
}
