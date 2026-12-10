const express = require("express");
const router = express.Router();


const {postNewArrivalsBooks}=require('../Controllers/newArrivals')


router.post('/api/newArrivalsBooks',postNewArrivalsBooks)


module.exports= router