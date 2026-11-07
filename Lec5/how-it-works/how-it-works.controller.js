const { Router } = require("express");
const HowItWorksService = require('./how-it-works.service')


const howItWorksRouter = new Router()

howItWorksRouter.get('/', HowItWorksService.getHowItWorks)

module.exports = howItWorksRouter
