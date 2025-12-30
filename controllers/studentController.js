const Student = require('../models/students')

exports.addStudent = async (req, res) => {
    try {
        const {name,rollno,email,department,year,age,marks} = req.body
        await Student.create({name,rollno,email,department,year,age,marks})
        res.json({ status: true, message: 'Student Added successfully !!' })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal Server Error' })
    }
}

exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find()
        res.json({ status: true, message: students })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal Server Error' })
    }
}

exports.updateStudent = async (req, res) => {
    try {
        const id = req.params.id
        const {name,rollno,email,department,year,age,marks,isActive} = req.body

        await Student.findByIdAndUpdate(id, {name,rollno,email,department,year,age,marks,isActive})

        res.json({ status: true, message: 'Student Updated Successfully!!' })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal Server Error' })
    }
}

exports.deleteStudent = async (req, res) => {
    try {
        const id = req.params.id
        await Student.findByIdAndDelete(id)
        res.json({ status: true, message: 'Student Deleted Successfully!!' })
    } catch (error) {
        console.log('Error:', error)
        res.json({ status: false, message: 'Internal Server Error' })
    }
}
