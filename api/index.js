import 'dotenv/config'; 
import express from 'express';
import mongoose from 'mongoose';
import authRouter from './routes/auth.js'; 
import hotelRouter from './routes/hotels.js'
import roomRouter from './routes/rooms.js'
import userRouter from './routes/users.js'
import cookieParser from 'cookie-parser';
import cors from "cors"

const app = express();
app.use(cookieParser())
app.use(express.json())
app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))

const uri='mongodb://localhost:27017/Hotels'
const connect=async ()=>{
    try{
    await mongoose.connect(uri)
        
    }catch(error){
    throw error
  }

}
  mongoose.connection.on("disconnected",()=>{
    console.log("mongodb disconnected")
  })
    mongoose.connection.on("connected",()=>{
    console.log("mongodb connected")
  })

app.use('/api/auth',authRouter)
app.use('/api/users',userRouter)
app.use('/api/rooms',roomRouter)
app.use('/api/hotel',hotelRouter)

app.use((err,req,res,next)=>{
  const errorStatus=err.status||500
  const errorMessage=err.message||"Something went wrong"
  return res.status(errorStatus).json({
    success:false,
    status:errorStatus,
    message:errorMessage,
    stack:err.stack
  })
})

app.listen(5000,()=>{
    console.log("Server running on port 5000")
    connect()
})

