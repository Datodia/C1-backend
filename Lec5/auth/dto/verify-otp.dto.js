const { z } = require("zod");

const verifyOtpDto = z.object({
    email: z
            .email('არასწორი იმეილის ფორმატია')
            .min(4)
            .max(50),
    otp: z
            .string('კოდი აუცილებელია')
            .regex(/^\d{6}$/, 'კოდი უნდა იყოს 6 ციფრი')
})

module.exports = verifyOtpDto
