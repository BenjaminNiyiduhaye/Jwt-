import User from '../model/user.js'
import jwt from 'jsonwebtoken'

export const registerUser = async (req, res) => {
    try {
        const { fullName, email, password } = req.body
        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({ message: 'User already exists' })
        }
        const newUser = new User({
            fullName,
            email,
            password
        })
        await newUser.save()
        res.status(201).json({
            message: "User created sucessfull",
            user: newUser
        })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: 'User not found' })
        }
        if (user.password !== password) {
            return res.status(400).json({ message: 'Invalid password' })
        }
        // 2. Define the Payload (Claims)
        // We usually put the user ID here.
        const Payload = {
            userId : user._id, // id from mongoDB 
            role : user.role // option but usefull for Authorization
        }
        // 3. Generate the Token
        const Token = jwt.sign(
            Payload, 
            process.env.JWT_SECRET, 
            { expiresIn : '1h' }
        )
        res.status(200).json({ message: 'User logged in successfully', user: {id : user._id, email : user.email}, Token })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export const getUserProfile = async (req, res) => {
    res.status(200).json({
        message: "User retrived successfull",
        user: req.user
    })
}