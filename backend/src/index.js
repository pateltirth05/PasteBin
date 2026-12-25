import express from "express"
import dotenv from 'dotenv'
const app=express()
dotenv.config()
const PORT=process.env.PORT || 5000
app.use(express.json())
app.get("/",(req,res)=>{
    res.send("Working")
})

app.listen(PORT,()=>{
    console.log(`Server is working on PORT ${PORT}`)
})