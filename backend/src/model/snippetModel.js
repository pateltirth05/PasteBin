import mongoose from "mongoose";

const snippetSchema=new mongoose.Schema({
title:{
type:String,
required:true,
trime:true
},
    code:{
        type:String,
        required:true,
    },
    language:{
        type:String,
        required:true
    },
    password:{
        type:String,
        default:null
    },
    expiryAt:{
        type: Date,
        default:null
    }
},{timestamps:true})

const Snippet=mongoose.model("Snippet",snippetSchema)
export default Snippet