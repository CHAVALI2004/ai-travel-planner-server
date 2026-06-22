const express = require("express");

const { generateTrip } = require("../controllers/aiController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/generate", authMiddleware, generateTrip);

module.exports = router;