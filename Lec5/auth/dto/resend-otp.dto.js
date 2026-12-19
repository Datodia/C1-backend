const { z } = require("zod");

const resendOtpDto = z.object({
    email: z
            .email('არასწორი იმეილის ფორმატია')
            .min(4)
            .max(50)
})

module.exports = resendOtpDto
