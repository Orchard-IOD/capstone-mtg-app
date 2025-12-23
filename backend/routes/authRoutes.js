const express = require("express");
const router = express.Router();
const Controllers = require("../controllers")

// register a new user
router.post("/register", Controllers.authController.register);

// auth existing user
router.post("/login", Controllers.authController.login);

module.exports = router;