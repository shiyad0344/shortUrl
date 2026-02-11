import mongoose from "mongoose";

export const connectDB= async ()=>{
    try {
       const conn= await mongoose.connect("mongodb+srv://saca0344:Shivam0344@cluster0.9ynbtmw.mongodb.net/?appName=Cluster0")
        console.log(`Connection established: ${conn.connection.host}`)
    } catch (error) {
        console.log('error occured during db connection',error)
        process.exit(1);
    }
}
