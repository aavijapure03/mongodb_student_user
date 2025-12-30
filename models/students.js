const mongoose = require('mongoose')

const studentSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    rollno: { 
        type: Number, 
        required: true, 
        unique: true 
    },
    email: { 
        type: String, 
        required: true, 
        unique: true 
    },
    department: { 
        type: String, 
        required: true 
    },
    year: { 
        type: Number, 
        required: true 
    },
    age: { 
        type: Number, 
        required: true 
    },
    marks: { 
        type: Number, 
        required: true 
    },
    isActive: { 
        type: Boolean, 
        default: true 
    }
})

module.exports = mongoose.model('students', studentSchema)
