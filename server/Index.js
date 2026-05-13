
const express=require("express");
const path=require("path");
const connection = require("./Mongodb/Config");
const router = require("./Router/userRouter");
const dotenv = require("dotenv")
const app=express();
const cors = require('cors')



dotenv.config()




connection()  // calling database



// app.post("/login",async(req,res)=>{
//     const {Name,email,password} = req.body

//     const userDetals = await userModel.create({Name,email,passwred})
//     res.json({data:userDetals,message:"succesfully created"})
// })

app.use(cors())

app.use(express.json())

app.use("/auth",router)


// app.get('/getUser',(req,res)=>{
//     res.send("fdkfjkij")
// })


app.listen(7000,()=>{
    console.log(" servier is running");
    
})


