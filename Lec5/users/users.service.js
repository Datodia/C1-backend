const { isValidObjectId } = require("mongoose")
const usersModel = require("./users.model")
const postsModel = require("../posts/posts.model")
const commentsModel = require("../comments/comments.model")

exports.getAllUsers = async (req, res) => {
    const filter = {}

    if(req.query.ageFrom){
        filter['age']= {...filter.age, '$gte': req.query.ageFrom}
    }

    if(req.query.ageTo){
        filter['age']= {...filter.age, '$lte': req.query.ageTo}
    }

    if(req.query.fullName){
        filter['fullName'] = {$regex:req.query.fullName,$options:'i'}
    }

    const page = Math.max(parseInt(req.query.page) || 1, 1)
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 30)
    const skip = (page - 1) * limit

    const [users, total] = await Promise.all([
        usersModel.find(filter)
            .sort({ _id: 1 })
            .skip(skip)
            .limit(limit)
            .populate('posts', 'title desc createdAt'),
        usersModel.countDocuments(  )
    ])

    res.json({
        data: users,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    })
}

exports.createUser = async (req, res) => {
    if(!req.body || !req.body?.fullName || !req.body?.email){
        return res.status(400).json({
            success: false,
            message: "Fullanem and email is requied"
        })
    }
    const newUser = await usersModel.create({
        fullName: req.body.fullName,
        age: req.body.age,
        email: req.body.email
    })

    res.status(201).json(newUser)
}

exports.getUserById =  async (req, res) => {
    const id = req.params.id
    if(!isValidObjectId(id)){
        return res.status(400).json({
            success: false,
            message: "Wrong Id provided"
        })
    }

    const user = await usersModel.findById(id)
    res.json(user)
}

exports.deleteUserById =  async (req, res) => {
    const id = req.params.id
    if(!isValidObjectId(id)){
        return res.status(400).json({
            success: false,
            message: "Wrong Id provided"
        })
    }

    const user = await usersModel.findByIdAndDelete(id)
    // remove comments on user's posts + user's own comments (and unlink them from posts)
    const userComments = await commentsModel.find({author: user._id}).select('_id')
    await postsModel.updateMany(
        {comments: {$in: userComments.map(c => c._id)}},
        {$pull: {comments: {$in: userComments.map(c => c._id)}}}
    )
    await commentsModel.deleteMany({$or: [{author: user._id}, {post: {$in: user.posts}}]})
    await postsModel.deleteMany({author: user._id})
    res.json(user)
}

exports.updateUserById =  async (req, res) => {
    const id = req.params.id
    if(!isValidObjectId(id)){
        return res.status(400).json({
            success: false,
            message: "Wrong Id provided"
        })
    }

    const user = await usersModel.findByIdAndUpdate(id, req.body, {new: true})
    res.json(user)
}