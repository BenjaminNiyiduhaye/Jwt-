import jwt from 'jsonwebtoken'
import User from '../auth/model/user.js'

export const protect = async (req, res, next) => {
    let token
    // check token in the header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // get token from the headers
            token = req.headers.authorization.split(' ')[1]

            // verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            // attach user data to the request (exclude password)
            req.user = await User.findById(decoded.userId).select('-password') 
            
            // allow access to the next middleware or routes
            next()
        } catch (error) {
            console.log(error)
            res.status(401).json({
                message: "Not Authorized"
            })
        }
    }
   
}

export const isAdmin = async (req, res, next) => {
    let token
    // check token in the header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // get token from the headers
            token = req.headers.authorization.split(' ')[1]

            // verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            // attach user data to the request (exclude password)
            req.user = await User.findById(decoded.userId).select('-password') 
            
            // allow access to the next middleware or routes if user is admin
            if (req.user.role !== 'admin') {
                return res.status(401).json({
                    message: "Not Authorized"
                })
            } else{
                next()
            }
           
        } catch (error) {
            console.log(error)
            res.status(401).json({
                message: "Not Authorized"
            })
        }
    }
}