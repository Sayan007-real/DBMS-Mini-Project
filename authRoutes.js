const express = require("express");

const router = express.Router();

const {
    signup,
    login
} = require("../controllers/authController");

/* Test Route */
router.get("/test", (req, res) => {
    res.send("Auth route working");
});

/* Signup Route */
router.post("/signup", signup);

/* Login Route */
router.post("/login", login);

module.exports = router;