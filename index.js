import express from 'express';
import { connectDB } from './DB/mongodb.js';
import dotenv from 'dotenv';
import router from './routes/url.route.js';

dotenv.config();

connectDB();

const app=express();
const PORT=8001;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('Hi from server')
})

app.use('/',router);


app.listen(PORT,()=>{
    console.log(`server is started at port ${PORT}`)
})