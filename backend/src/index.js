import express from "express"
import dotenv from 'dotenv'
import connectDB from "./config/db.js"
import snippetRouter from "./route/snipperRoute.js"
const app=express()
dotenv.config()
const PORT=process.env.PORT || 5000
app.use(express.json())
connectDB()
app.get("/",(req,res)=>{
    res.send("Working")
})
app.use("/api",snippetRouter)
app.listen(PORT,()=>{
    console.log(`Server is working on PORT ${PORT}`)
})