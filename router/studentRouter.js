const express = require('express');
const { allStudent } = require("../controllers/studentsControllers/allStudentController")
const { Student } = require("../controllers/studentsControllers/idStudentController")
const { addStudent } = require("../controllers/studentsControllers/addStudentController")
const { editStudent } = require("../controllers/studentsControllers/editStudentController")
const{ deleteStudent } = require("../controllers/studentsControllers/deleteStudentController")
const router = express.Router();




router.get("/all", allStudent);
router.get("/:id", Student);
router.post("/add", addStudent);
router.post("/:id/edit", editStudent);
router.delete("/:id/delete", deleteStudent)
module.exports = router;
