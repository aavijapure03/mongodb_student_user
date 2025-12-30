const { verifyToken } = require('../utils/jwt')

exports.authenticate = (req, res, next) => {
    const authHeader = req.headers.authorization

    if (!authHeader) {
        return res.json({
            status: false,
            message: 'Authorization header missing!'
        })
    }

    const token = authHeader.split(' ')[1]

    if (!token) {
        return res.json({
            status: false,
            message: 'Token missing!'
        })
    }

    try {
        const decoded = verifyToken(token)
        req.user = decoded 
        next()
    } catch (error) {
        return res.json({
            status: false,
            message: 'Invalid or Expired Token!'
        })
    }
}
