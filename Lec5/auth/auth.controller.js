const { Router } = require("express");
const AuthService = require('./auth.service');
const validate = require("../middlewares/validate.middleware");
const signUpDto = require("./dto/sign-up.dto");
const signInDto = require("./dto/sign-in.dto");
const verifyOtpDto = require("./dto/verify-otp.dto");
const resendOtpDto = require("./dto/resend-otp.dto");
const isAuthMiddleware = require("../middlewares/is-auth.middleware");
const rateLimiter = require("../middlewares/rate-limit.middleware");


const authRouter = new Router()

authRouter.post('/sign-up', rateLimiter({limit: 10, windowMs: 3 * 60 * 1000, blockMs: 15 * 60 * 1000}), validate(signUpDto), AuthService.signUp)
authRouter.post('/sign-in', rateLimiter({limit: 5, windowMs: 3 * 60 * 1000, blockMs: 5 * 60 * 1000}), validate(signInDto), AuthService.signIn)
authRouter.post('/verify-otp', rateLimiter({limit: 5, windowMs: 3 * 60 * 1000, blockMs: 5 * 60 * 1000}), validate(verifyOtpDto), AuthService.verifyOtp)
authRouter.post('/resend-otp', rateLimiter({limit: 5, windowMs: 3 * 60 * 1000, blockMs: 5 * 60 * 1000}), validate(resendOtpDto), AuthService.resendOtp)
authRouter.get('/current-user', isAuthMiddleware, AuthService.getCurrentUser)

module.exports = authRouter