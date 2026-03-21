import Hotels from "../models/Hotels.js"
import Rooms from "../models/Rooms.js"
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
export const getHotels=async (req,res,next)=>{
    const {min,max,city,featured,limit}=req.query
    let query={}
    if (city) query.city=city
    if (featured) query.featured=featured
    query.cheapestPrice={
        $gt:parseInt(min) || 1,
        $lt:parseInt(max) || 99999
    }
     try{
        const Hotel=await Hotels.find(query).limit(parseInt(limit))
        res.status(200).json({success:true,Data:Hotel})
    }catch(err){
       next(err)
    }
}

export const countbycities=async (req,res,next)=>{
     try{
        const cities=req.query.cities.split(",")
        const list =await Promise.all(cities.map(city=>{
            return Hotels.countDocuments({city:city})
        }))
        res.status(200).json({success:true,Data:list})
    }catch(err){
       next(err)
    }
}
export const getbytype=async (req,res,next)=>{
     try{
        const type=req.query.type
        const Hotel=await Hotels.find({city:city})
        res.status(200).json({success:true,Data:Hotel})
    }catch(err){
       next(err)
    }
}
export const countbytype=async (req,res,next)=>{
     try{
      if(!req.query.type){
        next(error(400,"Corrupt Query"))
      }
        const types=req.query.type.split(",")
        const list=await Promise.all(types.map(async type=>{
            const count=await Hotels.countDocuments({type:type})
            return {type:type,count:count}
        }))
        res.status(200).json({success:true,Data:list})
        
    }catch(err){
       next(err)
    }
}

export const getbyTags=async (req,res,next)=>{
     try{
        const {type,city,minprice}=req.query
        const Hotel=await Hotels.find({type:type,city:city,cheapestPrice:{$lte:minprice || 99999999}})
        res.status(200).json({success:true,Data:Hotel})
    }catch(err){
       next(err)
    }
}
export const getHotelRooms=async(req,res,next)=>{
    try{
        const hotel=await Hotels.findById(req.params.id)
        const list=await Promise.all(hotel.rooms.map(room=>{
            return Rooms.findById(room)
        }))
        res.status(200).json({success:true,Data:list,MSG:"Successfully fetched Hotel Rooms"})
    }catch(err){
        next(err)
    }
}