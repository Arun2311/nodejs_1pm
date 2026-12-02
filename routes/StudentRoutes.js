const express = require("express");

const router = express.Router();

const {getStudents,handleaddstudent,updateStudent,deleteStudent} =  require("../controllers/StudentController")


router.get("/", getStudents);

router.post("/", handleaddstudent);

router.put("/:id", updateStudent);

router.delete("/", deleteStudent);

module.exports = router;





















// const {
//     getStudents,
//     addStudent,
//     updateStudent,
//     deleteStudent
// } = require("../controllers/studentController");