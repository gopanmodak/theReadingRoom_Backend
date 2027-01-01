const express = require("express");
const { postFeaturedBooks, getFeaturedBooks, getSingleFeaturedBooks } = require("../Controllers/featuredBooksControllers");

const router = express.Router();

//Post
router.use('/api/post/featuredbooks', postFeaturedBooks)
//GET
router.use('/api/get/featuredbooks', getFeaturedBooks)
//Get Single Books
router.use('/api/get/single/featuredbooks/:id', getSingleFeaturedBooks)


module.exports = router;
