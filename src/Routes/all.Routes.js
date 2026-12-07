const express = require("express");
const register = require("../Controllers/register.controllers");
const { login } = require("../Controllers/login.controllers");
const { getSingleUser } = require("../Controllers/user.controller");
const { authMiddleware } = require("../Middleware/authMiddleware");
const { logoutMe } = require("../Controllers/logout.controllers");
const routes = express.Router();

routes.post('/api/register',register)
routes.post('/api/login',login)
routes.post('/api/logout',logoutMe)

//protect routes
routes.get('/api/me',authMiddleware,getSingleUser)

module.exports = routes;