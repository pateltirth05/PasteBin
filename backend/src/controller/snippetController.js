import mongoose from "mongoose";
import Snippet from "../model/snippetModel.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
const createSnippet=async(req,res)=>{
    try {
        let {title,code,language,password,expiryAt}=req.body;
        if(!title || !code || !language)
        {
            return res.status(400).json({success:false,message:"Fields should not be empty"})

        }
        if(password!==undefined && password!==null)
        {
             password=await bcrypt.hash(password,10)
           
        }
        console.log("Hashed password:", password);
        const result=await Snippet.create({title,code,language,password,expiryAt})
        res.status(201).json({success:true,message:"Snippet Created",data:result})
    } catch (error) {
        console.error(error.message)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
const getSnippetbyId=async(req,res)=>{
    const {id} =req.params
    const {token}=req.headers.authorization?.split(" ")[1]

    try {
        if(!mongoose.isValidObjectId(id))
        {
            return res.status(400).json({message:"ID is not valid"})
        }
     
        const result=await Snippet.findById(id)
        if(!result)
        {return res.status(404).json({success:false,message:"Not found"})}
        if(result.expiryAt && result.expiryAt < new Date()){
             return res.status(410).json({
        success: false,
        message: "This snippet has expired"
    });
        }
                if (result.password) {
            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "This snippet is password protected"
                });
            }

            try {
                const decodedToken = jwt.verify(
                    token,
                    process.env.JWT_SECRET
                );

                if (decodedToken.snippetId !== result._id.toString()) {
                    return res.status(401).json({
                        success: false,
                        message: "Invalid token"
                    });
                }

            } catch (error) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid or expired token"
                });
            }
        }

         const snippetData = result.toObject();
        delete snippetData.password;
        res.status(200).json({success:true,message:"Find successfully",data:snippetData})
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
const updateSnippetbyId=async(req,res)=>{
    const {title,code,language,password,expiryAt}=req.body
    const {id}=req.params

    try {
       if(!mongoose.isValidObjectId(id))
        {
            return res.status(400).json({message:"ID is not valid"})
        } 
            const updates = {};
 if (title !== undefined) updates.title = title;
        if (code !== undefined) updates.code = code;
        if (language !== undefined) updates.language = language;
        if (password !== undefined) updates.password = password;
        if (expiryAt !== undefined) updates.expiryAt = expiryAt;

        const result=await Snippet.findByIdAndUpdate(id,{$set:updates},{new:true,runValidators:true})
          if (!result) {
            return res.status(404).json({
                success: false,
                message: "Snippet not found"
            });
        }
                res.status(200).json({success:true,message:"Snippet Updated",data:result})

    } catch (error) {
           console.error(error.message)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
const getAllSnippets=async(req,res)=>{
    try {
        const result=await Snippet.find().sort({createdAt:-1})
         res.status(200).json({success:true,message:"Snippet Fetched Successfully",data:result})
    } catch (error) {
          console.error(error.message)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
const verifySnippetPassword=async(req,res)=>{
    const {id}=req.params;
    const{ password}=req.body
    try {
        if(!mongoose.isValidObjectId(id))
        {
            return res.status(400).json({message:"ID is not valid"})
        }
     
        const result=await Snippet.findById(id)
        if(!result)
        {return res.status(404).json({success:false,message:"Not found"})}
         if(result.expiryAt && result.expiryAt < new Date()){
             return res.status(410).json({
        success: false,
        message: "This snippet has expired"
    });
        }
        if (!result.password) {
            return res.status(401).json({
                success: false,
                message: "This snippet is not password protected"
            });
        }
        const isMatch=await bcrypt.compare(password,result.password)
        const token =jwt.sign({snippetId:result._id},process.env.JWT_SECRET,{expiresIn:"10m"})
        if(!isMatch)
        {
             return res.status(401).json({
                success: false,
                message: "The entered password is incorrect"
            });
        }
        res.status(200).json({success:true,message:"Correct Password",token})
    } catch (error) {
         console.error(error.message)
        return res.status(500).json({message:"Internal Server Error"})
    }
}
export { createSnippet,getSnippetbyId,deleteSnippetbyId,updateSnippetbyId,getAllSnippets,verifySnippetPassword}