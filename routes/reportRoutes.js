const express = require("express");
const router = express.Router();

const { getProjectReport } = require("../controller/reportController");
const { protect } = require("../middleware/authMiddleware");

// endpoint
//  Request
router.get("/projects/:id/report", protect, getProjectReport);

module.exports = router;