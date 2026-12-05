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
    images: {
        type: [{
            url: { type: String, required: true },
            publicId: { type: String, required: true }
        }],
        default: []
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