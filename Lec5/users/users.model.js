const { default: mongoose } = require("mongoose");


const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        require: true
    },
    age: {
        type: Number,
    },
    email:{
        type: String,
        require: true,
        unique: true,
        lowercase: true
    }
})

module.exports = mongoose.model('users', userSchema)