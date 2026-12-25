import mongoose from "mongoose";
import Snippet from "../model/snippetModel.js";

const createSnippet=async(req,res)=>{
    try {
        const {code,language,password,expiryAt}=req.body;
        if(!code || !language)
        {
            return res.status(400).json({success:false,message:"Fields should not be empty"})

        }
        const result=await Snippet.create({code,language,password,expiryAt})
        res.status(201).json({success:true,message:"Snippet Created",data:result})
    } catch (error) {
        console.error(error.message)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
const getSnippetbyId=async(req,res)=>{
    const {id} =req.params
    try {
        if(!mongoose.isValidObjectId(id))
        {
            return res.status(400).json({message:"ID is not valid"})
        }
        const result=await Snippet.findById(id)
        if(!result)
        {return res.status(404).json({success:false,message:"Not found"})}
        res.status(200).json({success:true,message:"Find successfully",data:result})
    } catch (error) {
         console.error(error.message)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
const deleteSnippetbyId=async(req,res)=>{
    const {id}=req.params
    try {
         if(!mongoose.isValidObjectId(id))
        {
            return res.status(400).json({message:"ID is not valid"})
        }
        const result=await Snippet.findByIdAndDelete(id)
      if (!result) {
    return res.status(404).json({
        success: false,
        message: "Snippet not found"
    });
}
        res.status(200).json({success:true,message:"Snippet Deleted"})

    } catch (error) {
            console.error(error.message)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
export { createSnippet,getSnippetbyId,deleteSnippetbyId}