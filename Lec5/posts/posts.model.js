const { default: mongoose } = require("mongoose");

const postSchema = new mongoose.Schema({
    title: {
        type: String,
        require: true
    },
    desc: {
        type: String,
        require: true
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: 'users'
    },
    comments: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'comments',
        default: []
    },
    likes: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'users',
        default: []
    },
    dislikes: {
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'users',
        default: []
    }
}, {timestamps: true})

module.exports = mongoose.model('posts', postSchema)