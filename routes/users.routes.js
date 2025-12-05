const express = require('express')
const userController = require("../controller/users.controller.js")
const route = express.Router()

route.get('/users', userController.GET)
route.get('/users/:id', userController.GET_BY_ID)
route.post('/users', userController.POST)
route.put('/users/:id', userController.UPDATE)
route.delete('/users/:id', userController.DELETE)


module.exports = route