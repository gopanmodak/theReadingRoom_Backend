const express = require("express");
const router = express.Router();

const {
  postNewArrivalsBooks,
  getNewArrivalsBooks,
  getSingleNewArrivalsBooks,
} = require("../Controllers/newArrivals");

router.post("/api/post/newArrivalsBooks", postNewArrivalsBooks);
router.get("/api/get/newArrivalsBooks", getNewArrivalsBooks);
router.get("/api/get/single/newArrivalsBooks/:id", getSingleNewArrivalsBooks);

module.exports = router;
