import Room from "../models/Rooms.js"
import Hotels from "../models/Hotels.js"
import { error } from "../utils/error.js"
export const createRoom=async (req,res,next)=>{
    const hotelID=req.params.hotelid
    console.log(hotelID)
    const newRoom=new Room(req.body)
    try{
        const savedRoom=await newRoom.save()
        try{
            await Hotels.findByIdAndUpdate(hotelID,
                {$push:{rooms:savedRoom._id}
            })
        }catch(err){
            return next(err)
        }
        res.status(200).json({success:true,MSG:"Successfully Added a room"})
    }catch(err){
        next(err)
    }
}
export const updateRoom=async (req,res,next)=>{
    const roomID=req.params.roomid
    try{
        const UpdatedRoom=await Room.findByIdAndUpdate(roomID,
            {$set:req.body}
            ,{new:true}
        ) 
        res.status(200).json({success:true,MSG:"Successfully updated a room",Data:updateRoom})
    }catch(err){
        next(err)
    }
}
export const updateRoomAvaliablity=async (req,res,next)=>{

    try{
       await Room.updateOne({"roomNumber._id":req.params.id},
        {
        $push:{
            "roomNumber.$.unavailableDates": req.body.dates
        }
        })
     res.status(200).json({success:true,MSG:"Successfully Updated The avialbilty of this room"})
    }catch(err){
        next(err)
    }
}
export const deleteRoom=async (req,res,next)=>{
    const roomID=req.params.roomid
    const hotelID=req.params.hotelid
    console.log(hotelID)
    try{
        const UpdatedRoom=await Room.findByIdAndDelete(roomID)
         try{
            await Hotels.findByIdAndUpdate(hotelID,
                {$pull:{rooms:roomID}
            })
        }catch(err){
            return next(err)
        } 
        res.status(200).json({success:true,MSG:"Successfully Deleted a room"})
    }catch(err){
        next(err)
    }
}
export const getRoom=async (req,res,next)=>{
    const roomID=req.params.roomid
    try{
        const rooms=await Room.findById(roomID) 
        res.status(200).json({success:true,Data:rooms})
    }catch(err){
        next(err)
    }
}
export const getallRooms=async (req,res,next)=>{
    try{
        const room=await Room.find() 
        res.status(200).json({success:true,Data:room})
    }catch(err){
        next(err)
    }
}
export const getEveryRoom=async (req,res,next)=>{
     try{
        const room=await Room.find()
        res.status(200).json({success:true,Data:room})
    }catch(err){
       next(err)
    }
}