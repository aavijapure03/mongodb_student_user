const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://aavijapure03_db_user:Aish%40123@cluster0.jsxraoa.mongodb.net/?appName=Cluster0')
        console.log('Database connected !!')
    } catch (error) {
        console.log(error)
        console.log('Failed to connect !!')
    }
}

module.exports = connectDB