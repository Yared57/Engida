import mongoose from "mongoose"
const {Schema}=mongoose
const RoomSchema=new Schema({
    title:{
        type:String,
        required:true,
        unique:true
    },
    price:{
        type:Number,
        required:true,
        
    },
    description:{
        type:String,
        required:true,
    },
    maxPeople:{
        type:Number,
        required:true,
    },
    roomNumber:{
        type:[{number:Number,unavailableDates:{type:[Date]}}],
        default:false
    },
    
},{timestamps:true}
)
export default mongoose.model("Room",RoomSchema)