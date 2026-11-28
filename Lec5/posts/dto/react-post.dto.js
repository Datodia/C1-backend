const { z } = require("zod");

const ReactPostDto = z.object({
    type: z.enum(['like', 'dislike'], 'რეაქცია უნდა იყოს like ან dislike')
})

module.exports = ReactPostDto
