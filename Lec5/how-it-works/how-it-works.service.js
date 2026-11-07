const fs = require("fs")
const path = require("path")
const usersModel = require("../users/users.model")
const postsModel = require("../posts/posts.model")
const commentsModel = require("../comments/comments.model")

const templatePath = path.join(__dirname, 'how-it-works.html')

exports.getHowItWorks = async (req, res) => {
    const [template, users, posts, comments] = await Promise.all([
        fs.promises.readFile(templatePath, 'utf8'),
        usersModel.countDocuments(),
        postsModel.countDocuments(),
        commentsModel.countDocuments()
    ])

    const html = template
        .replace('{{users}}', users)
        .replace('{{posts}}', posts)
        .replace('{{comments}}', comments)

    res.type('html').send(html)
}
