require('dotenv').config()
const express=require('express')
const { MongoClient, ServerApiVersion } = require('mongodb');
const { default: mongoose } = require('mongoose');
const app=express()
const mogoose=require('mongoose')
const pass=process.env.ATLAS_Password
const password = encodeURIComponent(pass);


const uri = `mongodb+srv://yared_db_user:${password}@cluster0.ntgf5qz.mongodb.net/?appName=Cluster0`;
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

app.get("/",(req,res)=>{
    res.status(200).json({MSG:"Hello"})
})
app.listen(5000,()=>{
    console.log("Server running on port 5000")
    connect()
})

