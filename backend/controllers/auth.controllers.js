import { User } from "../models/user.model.js";
import bcrypt from 'bcryptjs';
import { generateToken } from "../utils/generateToken.js";

export const signup = async (req , res) =>{
    try {
        const {fullname , username , email , password} = req.body;
        if(!fullname || !username || !email || !password){
            return res.status(400).json({message: 'All fields are required'}) 
        }
        const EmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if(!EmailRegex.test(email)){
            return res.status(400).json({message: 'Invalid email format'}) 
        }

        if(password.length < 8 ){
            return res.status(400).json({message: 'Password must be at least 8 characters long'}) 
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const user = await User.findOne({username});
        if(user){
            return res.status(400).json({message: 'Username already exists'})
        }

        const createdUser = await User.create({
            fullname,
            username,
            email,
            password: hashedPassword,
            
        })

        if(createdUser){
            generateToken(createdUser._id , res);
            await createdUser.save()

             return res.status(201).json({
            message: "Account created successfully",
            _id: createdUser._id,
            fullname: createdUser.fullname,
            username: createdUser.username,
            email: createdUser.email,
            profileImg: createdUser.profileImg,
            coverImg: createdUser.coverImg,
            bio: createdUser.bio,
            location: createdUser.location,
            link: createdUser.link,
            followers: createdUser.followers,
            followings: createdUser.followings,
            
        })
        }

       
    } catch (error) {
        console.log(`Error in signup ${error.message}`) 
        res.status(500).json({message: 'Internal Server Error'}) 
    }
}

export const login = async (req , res) =>{
    try {
        const {username , password} = req.body;
        const user = await User.findOne({username})
        const isPasswordCorrect = await bcrypt.compare(password , user?.password || '')
        if(!user || !isPasswordCorrect){
            return res.status(400).json({message: 'Invalid credentials '}) 
        }
        generateToken(user._id, res);
        return res.status(200).json({
            _id: user._id,
            fullname: user.fullname,
            username: user.username,
            email: user.email,
            profileImg: user.profileImg,
            coverImg: user.coverImg,
            bio: user.bio,
            location: user.location,
            link: user.link,
            followers: user.followers,
            followings: user.followings,
        })
    } catch (error) {
        console.log(`Error in login ${error.message}`) 
        res.status(500).json({message: 'Internal Server Error'}) 
    }
}

export const logout = async (req , res)=>{
    try {
        res.clearCookie('jwt' , '' , {maxAge: 0})
        res.status(200).json({message: 'Logged out successfully'})
    } catch (error) {
        console.log(`Error in logout ${error.message}`) 
        res.status(500).json({message: 'Internal Server Error'}) 
    }
}

export const getMe = async (req , res)=>{
    try {
        const user = await User.findById(req.user._id).select('-password')
        return res.status(200).json(user)
    } catch (error) {
        console.log(`Error in getMe ${error.message}`) 
        res.status(500).json({message: 'Internal Server Error'}) 
    }
}
