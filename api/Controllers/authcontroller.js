import User from "../models/User.js"
import bcrypt from "bcrypt"
import { error } from "../utils/error.js"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
export const register=async (req,res,next)=>{
    try{
        const hashedpassword=await bcrypt.hash(req.body.password,10)
        const newUser=new User({
            username:req.body.username,
            email:req.body.email,
            password:hashedpassword,
            country:req.body.country,
            city:req.body.city,
            phone:req.body.phone,
            img:req.body.img
        })
        await newUser.save()
        res.status(200).json({success:true,MSG:"Succesfully Registered a User"})
    }catch(err){
        next(err)
    }
   
}
export const login=async (req,res,next)=>{
    try{
        const {password,username}=req.body
        if(!password||!username) return next(error(400, "password and username are required"))
        const user=await User.findOne({username:username})
        if(user==null) return res.status(400).json({success:false,MSG:"Did not find any user with"})
        const match=await bcrypt.compare(password,user.password)
        if(match) {
            const token=jwt.sign(
                {id:user.id,isAdmin:user.isAdmin}
                ,process.env.JWT_SECRET_KEY)
            const {password,isAdmin,...Data}=user._doc
            return res.cookie("access_token",token,{
                httpOnly:true,
                path:"/"
            }).status(200).json({success:true,MSG:"Succesfully Logged in",Data:Data,Admin:isAdmin})
        } 
        res.status(400).json({success:false,MSG:"Incorrect Password"})
        
    }catch(err){
        next(err)
    }
   
}