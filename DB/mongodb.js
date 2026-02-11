import mongoose from "mongoose";

export const connectDB= async ()=>{
    try {
       const conn= await mongoose.connect(process.env.MONGODB_URL);
        console.log(`Connection established: ${conn.connection.host}`)
    } catch (error) {
        console.log('error occured during db connection',error)
        process.exit(1);
    }
}
