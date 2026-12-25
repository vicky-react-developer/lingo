const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const {
    getTasks,
    getAllTaskExercises,
    submitAllTaskExercise
} = require("../controllers/taskController");

router.get("/get-tasks", protect, getTasks);
router.get("/:partId/:taskTypeId/exercises", protect, getAllTaskExercises);
router.post("/submit-exercise",protect,submitAllTaskExercise);

module.exports = router;