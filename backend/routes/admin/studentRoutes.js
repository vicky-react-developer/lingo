const express = require("express");
const router = express.Router();
const { getStudents, assignFaculty, getStudentTaskAccess, updateStudentTaskAccess } = require("../../controllers/admin/adminStudentController")

router.get("/", getStudents);
router.put("/:studentId/assign-faculty", assignFaculty);
router.get("/:studentId/task-access", getStudentTaskAccess);
router.put("/:studentId/task-access", updateStudentTaskAccess);

module.exports = router;