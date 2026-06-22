const express = require("express");

const {
  createTrip,
  getTrips,
  getTrip,
  updateTrip,
  deleteTrip,
} = require("../controllers/tripController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, createTrip);

router.get("/", authMiddleware, getTrips);

router.get("/:id", authMiddleware, getTrip);

router.put("/:id", authMiddleware, updateTrip);

router.delete("/:id", authMiddleware, deleteTrip);

module.exports = router;