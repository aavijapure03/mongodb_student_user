const express = require('express')
const router = express.Router()
const studentController = require('../controllers/studentController')

router.post('/add-student', studentController.addStudent)

router.get('/get-students', studentController.getStudents)

router.put('/update-student/:id', studentController.updateStudent)

router.delete('/delete-student/:id', studentController.deleteStudent)

module.exports = router