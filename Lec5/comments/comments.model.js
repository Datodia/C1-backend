const { default: mongoose } = require("mongoose");

const commentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'users'
    },
    post: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: 'posts'
    }
}, {timestamps: true})

module.exports = mongoose.model('comments', commentSchema)
