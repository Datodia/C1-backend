const { z } = require("zod");
const { isValidObjectId } = require("mongoose");

const CreatePostDto = z.object({
    title: z
            .string('სათაური აუცილებელია')
            .trim()
            .min(3, 'მინიმალური ოდენობაა 3')
            .max(100, 'მაქსიმალურია 100'),
    desc: z
            .string('აღწერა აუცილებელია')
            .trim()
            .min(5, 'მინიმალური ოდენობაა 5')
            .max(1000, 'მაქსიმალურია 1000'),
    author: z
            .string('ავტორი აუცილებელია')
            .refine(isValidObjectId, 'ავტორის id არასწორია')
})

module.exports = CreatePostDto
