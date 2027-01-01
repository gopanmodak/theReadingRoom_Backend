const bestSellingsBooks = require("../Model/bestSellingModels");
const bestSellingsBooksData = require("../ApiData/BestSelling.json");

//POST BestSellings Books
const postBestSellingBooks = async (req, res) => {
  try {
    const count = await bestSellingsBooks.countDocuments();
    if (count > 0) {
      return res.status(400).send({
        message: "New BestSelling Books Alreday Added",
        sucess: false,
      });
    }

    const result = await bestSellingsBooks.insertMany(bestSellingsBooksData);
    res.status(201).send({
      message: "Books Added Sucessfully",
      insertedCount: result.insertedCount,
    });
  } catch (error) {
    res.status(500).send({
      message: "Server Error Bestselling Books Not POST",
    });
  }
};

//GET Best selling Books

const getBestSellingBooks = async (req, res) => {
  try {
    const result = await bestSellingsBooks.find();
    if (result.length === 0) {
      return res.status(404).send({
        message: "Server Error Bestselling Books Is Not Found DB",
        sucess:false
      });
    }

    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: "Server Error Bestselling Not Not GET",
      error: error.message,
    });
  }
};

//GET Best selling Books

const getSingleBestSellingBooks = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await bestSellingsBooks.findById(id);
    if (!result) {
      return res.status(404).send({
        message: "Error ...Bestselling Books Not Found",
        error: error.message,
      });
    }

    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      success: false,
      message: "Failed To Retrieve Single Bestselling Books GET",
      error: error.message,
    });
  }
};
module.exports = {
  postBestSellingBooks,
  getBestSellingBooks,
  getSingleBestSellingBooks,
};
