const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");

const { getAllTasksReport, getFunctionalTasksReport, getAllTasksReportDetails, getFunctionalTasksReportDetails } = require("../controllers/reportController");

router.get("/all-tasks", protect, getAllTasksReport);
router.get("/functional-tasks", protect, getFunctionalTasksReport);
router.get("/all-tasks/:partId/:taskTypeId", protect, getAllTasksReportDetails);
router.get("/functional-tasks/:taskId", protect, getFunctionalTasksReportDetails);

module.exports = router;