const express = require("express");
const loginRoutes = express.Router();
const loginUser = require("../controllers/loginController");

loginRoutes.post("/login", loginUser);

module.exports = loginRoutes;
