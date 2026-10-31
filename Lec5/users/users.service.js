const { isValidObjectId } = require("mongoose")
const usersModel = require("./users.model")

exports.getAllUsers = async (req, res) => {
    const users = await usersModel.find()
    res.json(users)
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