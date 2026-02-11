import mongoose from "mongoose";

const urlSchema=new mongoose.Schema({
    orgUrl:{
        type:String,
        required:true
    },
    shortCode:{
        type:String,
        unique:true,
        required:true
    },
    clicks:{
        type:Number,
        default:0
    }
},{timestamps:true})

export const URL=mongoose.model('url',urlSchema);
