const { z } = require("zod");
const { isValidObjectId } = require("mongoose");

const CreateCommentDto = z.object({
    content: z
            .string('კომენტარის ტექსტი აუცილებელია')
            .trim()
            .min(1, 'კომენტარი ცარიელია')
            .max(500, 'მაქსიმალურია 500'),
    author: z
            .string('ავტორი აუცილებელია')
            .refine(isValidObjectId, 'ავტორის id არასწორია'),
    post: z
            .string('პოსტი აუცილებელია')
            .refine(isValidObjectId, 'პოსტის id არასწორია')
})

module.exports = CreateCommentDto
