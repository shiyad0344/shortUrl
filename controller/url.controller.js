import {URL} from "../model/url.model.js";
import { nanoid } from "nanoid";

 export const createShortUrl= async(req,res)=>{
    try {
        const shortCode=nanoid(8);
        const {orgUrl}=req.body;
        const newUrl= await URL.create({
            orgUrl,
            shortCode
        });
        
        res.status(200).json(`http://localhost:8001/${shortCode}`);
    } catch (error) {
        console.error("error occured during nanoid generation",error)
    }
}

export const redirect=async(req,res)=>{
    const {shortCode}=req.params;

    // console.log(shortCode)

    const link=await URL.findOne({shortCode});

    if(!link) res.status(400).json("Invalid Url request")
    

        await URL.findOneAndUpdate({shortCode},{$inc:{clicks:1}});
        return res.redirect(link.orgUrl);
    
}
