import express from 'express';
import { createShortUrl } from '../controller/url.controller.js';
import { redirect } from '../controller/url.controller.js';


const router=express.Router();


router.post('/',createShortUrl);    
router.get('/:shortCode', redirect);

export default router;