import express from 'express';
import { connectDB } from './DB/mongodb.js';
import { createShortUrl } from './controller/url.controller.js';
import { redirect } from './controller/url.controller.js';
import dotenv from 'dotenv';

dotenv.config();

connectDB();

const app=express();
const PORT=8001;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/',(req,res)=>{
    res.send('Hi from server')
})


app.post('/',createShortUrl);

app.get('/:shortCode', redirect);


app.listen(PORT,()=>{
    console.log(`server is started at port ${PORT}`)
})