const postModel = require("./posts.model")
const usersModel = require("../users/users.model")
const commentsModel = require("../comments/comments.model")
const { uploadBuffer, deleteImages } = require("../config/cloudinary")

exports.getAllPosts = async (req, res) => {
    const posts = await postModel.find()
        .sort({ createdAt: -1 })
        .populate('author', 'fullName')
        .populate({
            path: 'comments',
            select: 'content author createdAt',
            populate: { path: 'author', select: 'fullName' }
        })
    res.json(posts)
}

exports.createPost = async (req, res) => {
    const files = req.files ?? []

    const results = await Promise.allSettled(files.map(f => uploadBuffer(f.buffer)))
    const images = results.filter(r => r.status === 'fulfilled').map(r => r.value)
    if (images.length !== files.length) {
        results.filter(r => r.status === 'rejected')
            .forEach(r => console.error('cloudinary upload failed:', r.reason?.message || r.reason))
        // roll back whatever made it to cloudinary before the failure
        await deleteImages(images.map(i => i.publicId))
        return res.status(502).json({ success: false, message: 'ფოტოს ატვირთვა ვერ მოხერხდა' })
    }

    const newPost = await postModel.create({
        title: req.body.title,
        desc: req.body.desc,
        images,
        author: req.userId
    })

    await usersModel.findByIdAndUpdate(req.userId, {
        $push: {posts: newPost._id}
    }, {new: true})

    await newPost.populate('author', 'fullName')
    res.status(201).json(newPost)
}

exports.getPostById =  async (req, res) => {
    const id = req.params.id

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

    // only the author can delete
    const post = await postModel.findOneAndDelete({ _id: id, author: req.userId })
    if (!post) {
        return res.status(404).json({ success: false, message: "Post not found or you are not its author" })
    }
    await deleteImages(post.images.map(i => i.publicId))
    await usersModel.findByIdAndUpdate(post.author, {
        $pull: {posts: post._id}
    }, {new: true})
    await commentsModel.deleteMany({post: post._id})
    res.json(post)
}

exports.updatePostById =  async (req, res) => {
    const id = req.params.id

    // only the author can edit; only title/desc (validated by UpdatePostDto)
    const post = await postModel.findOneAndUpdate({ _id: id, author: req.userId }, req.body, {new: true})
        .populate('author', 'fullName')
    if (!post) {
        return res.status(404).json({ success: false, message: "Post not found or you are not its author" })
    }
    res.json(post)
}

// toggles like/dislike: same reaction again removes it, opposite reaction switches it
exports.reactToPost = async (req, res) => {
    const id = req.params.id
    const userId = req.userId
    const { type } = req.body

    const post = await postModel.findById(id)
    if (!post) {
        return res.status(404).json({ success: false, message: "post not found" })
    }

    const field = type === 'like' ? 'likes' : 'dislikes'
    const opposite = type === 'like' ? 'dislikes' : 'likes'
    const alreadyReacted = post[field].some(uid => uid.equals(userId))

    const update = alreadyReacted
        ? { $pull: { [field]: userId } }
        : { $addToSet: { [field]: userId }, $pull: { [opposite]: userId } }

    const updated = await postModel.findByIdAndUpdate(id, update, { new: true })

    res.json({
        success: true,
        data: {
            likes: updated.likes,
            dislikes: updated.dislikes,
            myReaction: alreadyReacted ? null : type
        }
    })
}
