const jwt = require('jsonwebtoken')

const JWT_SECRET_KEY = "LEADSOFT@JWT#2025SECRETKEY"

// GENERATE JWT TOKEN
exports.generateToken = (user) => {
    return jwt.sign(
        {
            id: user.id,
            fullName: user.fullName,
            emailAddress: user.emailAddress,
            mobileNo: user.mobileNo
        },
        JWT_SECRET_KEY,
        { expiresIn: '1h' }
    )
}

// VERIFY JWT TOKEN
exports.verifyToken = (token) => {
    return jwt.verify(token, JWT_SECRET_KEY)
}
