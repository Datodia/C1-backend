const usersModel = require('../users/users.model')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const sendEmail = require('../lib/mailer')
const otpEmail = require('../lib/templates/otp')
const welcomeEmail = require('../lib/templates/welcome')
require('dotenv').config()

const OTP_MINUTES = 5

const setAndSendOtp = async (user) => {
    const code = crypto.randomInt(100000, 1000000).toString()
    user.otpCode = await bcrypt.hash(code, 10)
    user.otpExpirationDate = Date.now() + OTP_MINUTES * 60 * 1000
    await user.save()

    const {subject, text, html} = otpEmail({fullName: user.fullName, code, minutes: OTP_MINUTES})
    sendEmail(user.email, subject, text, html) // fire and forget so sign-up never waits on the mail provider
}

exports.signUp = async (req, res) => {
    const {email, fullName, password} = req.body
    const existUser = await usersModel.findOne({email})
    if(existUser){
        return res.status(400).json({success: false, message: "user already exists"})
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const newUser = await usersModel.create({
        fullName: fullName,
        email: email,
        password: hashedPassword
    })

    await setAndSendOtp(newUser)

    res.status(201).json({success: true, message: "user registed successfully"})
}



exports.signIn = async (req, res) => {
    const {email, password} = req.body
    const existUser = await usersModel.findOne({email}).select('+password +otpCode')
    if(!existUser){
        return res.status(400).json({success: false, message: "Email or Password is invalid"})
    }

    const isPassEqual = await bcrypt.compare(password, existUser.password)
    if(!isPassEqual){
        return res.status(400).json({success: false, message: "Email or Password is invalid"})
    }

    // legacy users (no otpCode) stay allowed
    if(!existUser.verified && existUser.otpCode){
        return res.status(403).json({success: false, code: 'NOT_VERIFIED', message: 'Please verify your email'})
    }
    
    const payload = {
        userId: existUser._id
    }

    const token = await jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "1h"})

    res.status(201).json({success: true, data: token})
}


exports.verifyOtp = async (req, res) => {
    const {email, otp} = req.body
    const user = await usersModel.findOne({email}).select('+otpCode +otpExpirationDate')
    const isValid = user && user.otpCode && user.otpExpirationDate > Date.now() && await bcrypt.compare(otp, user.otpCode)
    if(!isValid){
        return res.status(400).json({success: false, message: "Invalid or expired code"})
    }

    user.verified = true
    user.otpCode = undefined
    user.otpExpirationDate = undefined
    await user.save()

    const {subject, text, html} = welcomeEmail({fullName: user.fullName, appUrl: process.env.CLIENT_URL})
    sendEmail(user.email, subject, text, html) // fire and forget, sendEmail never throws

    const token = await jwt.sign({userId: user._id}, process.env.JWT_SECRET, {expiresIn: "1h"})

    res.status(200).json({success: true, data: token})
}


exports.resendOtp = async (req, res) => {
    const {email} = req.body
    const user = await usersModel.findOne({email})
    if(user && !user.verified){
        await setAndSendOtp(user)
    }

    res.status(200).json({success: true, message: "If the account exists, a new code was sent"})
}


exports.getCurrentUser = async (req, res) => {
    const user = await usersModel.findById(req.userId)
    res.json(user)
}