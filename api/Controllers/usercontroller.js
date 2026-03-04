import Users from "../models/User.js"
import { error } from "../utils/error.js"
import jwt from "jsonwebtoken"

export const updateUser=async (req,res,next)=>{
     try{
            const updatedUser=await Users.findByIdAndUpdate(req.params.id,
                    {$set:req.body},
                    {new:true})
            res.status(200).json({success:true,MSG:"Updated Name",Data:updatedUser})
        }catch(err){
           next(err)
        }
}
export const deleteUser=async (req,res,next)=>{
    try{
            const updatedUser=await Users.findByIdAndDelete(req.params.id)
            res.send("deleted")
        }catch(err){
           next(err)
        }
}
export const getUser=async (req,res,next)=>{
     try{
            const User=await Users.findById(req.params.id)
            if(!User) return next(error(404,"User not found"))
            res.status(200).json({success:true,Data:User})
        }catch(err){
            next(err)
        }
}
export const getAllUsers=async (req,res,next)=>{
     try{
        const User=await Users.find()
        res.status(200).json({success:true,Data:User})
    }catch(err){
       next(err)
    }
}