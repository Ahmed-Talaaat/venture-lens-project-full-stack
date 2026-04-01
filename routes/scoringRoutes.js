const express = require("express");
const { getProjectScore } = require("../controller/scoringController");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");


router.get("/:id/score",protect, getProjectScore);

module.exports = router;