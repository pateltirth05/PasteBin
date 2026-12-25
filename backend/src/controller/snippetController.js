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
export default createSnippet