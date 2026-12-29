const express = require("express");
const router = express.Router();

const {
  postNewArrivalsBooks,
  getNewArrivalsBooks,
  getSingleNewArrivalsBooks,
} = require("../Controllers/newArrivals");
// Post
router.post("/api/post/newArrivalsBooks", postNewArrivalsBooks);
// Get
router.get("/api/get/newArrivalsBooks", getNewArrivalsBooks);
// Get Single books
router.get("/api/get/single/newArrivalsBooks/:id", getSingleNewArrivalsBooks);

module.exports = router;
