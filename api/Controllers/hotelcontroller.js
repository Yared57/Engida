import Hotels from "../models/Hotels.js"
import { error } from "../utils/error.js"
export const createHotel=async (req,res,next)=>{
     try {
            const newHotel=new Hotels(req.body)
            const savedHotel=await newHotel.save()
            res.json({MSG:"Success"})
        }catch(err){
           next(err)
        }
}
export const updateHotel=async (req,res,next)=>{
     try{
            const updatedHotel=await Hotels.findByIdAndUpdate(req.params.id,
                    {$set:req.body},
                    {new:true})
            res.status(200).json({success:true,MSG:"Updated Name",Data:updatedHotel})
        }catch(err){
           next(err)
        }
}
export const deleteHotel=async (req,res,next)=>{
    try{
            const updatedHotel=await Hotels.findByIdAndDelete(req.params.id)
            res.status(200).json({success:true,MSG:"Yo have deletd the hotel"})
        }catch(err){
           next(err)
        }
}
export const getHotel=async (req,res,next)=>{
     try{
            const Hotel=await Hotels.findById(req.params.id)
            if(!Hotel) return next(error(404,"Hotel not found"))
            res.status(200).json({success:true,Data:Hotel})
        }catch(err){
            next(err)
        }
}
export const getAllHotels=async (req,res,next)=>{
     try{
        const Hotel=await Hotels.find()
        res.status(200).json({success:true,Data:Hotel})
    }catch(err){
       next(err)
    }
}