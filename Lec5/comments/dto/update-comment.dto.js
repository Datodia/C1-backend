const CreateCommentDto = require("./create-comment.dto");

const UpdateCommentDto = CreateCommentDto.pick({ content: true })

module.exports = UpdateCommentDto
