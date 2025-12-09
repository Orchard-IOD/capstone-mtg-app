const express = require("express");
const router = express.Router();
const Controllers = require("../controllers")

router.post("/register", Controllers.authController.register);
router.post("/login", Controllers.authController.login);

module.exports = router;