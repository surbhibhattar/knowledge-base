const express = require("express");
const router = express.Router();
const authController = require("../controllers/auth.controller");

router.post("/signup", (req, res) => {
    authController.signUp(req.body);
});

router.post("/signin", (req, res) => {
  authController.signIn(req.body);
});

module.exports = router; 
