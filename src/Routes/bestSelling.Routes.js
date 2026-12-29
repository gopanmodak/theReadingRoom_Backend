const express = require("express");
const { postBestSellingBooks, getBestSellingBooks, getSingleBestSellingBooks } = require("../Controllers/BestSellingController");
const router = express.Router();

//Post
router.post("/api/post/bestSellingBook",postBestSellingBooks)
//Get
router.get("/api/get/bestSellingBook",getBestSellingBooks)
//Get single books
router.get("/api/get/single/bestSellingBook/:id",getSingleBestSellingBooks)

module.exports = router;