const bestSellingsBooks = require("../Model/bestSellingModels");
const bestSellingsBooksData = require("../ApiData/BestSelling.json");

//POST BestSellings Books
const postBestSellingBooks = async (req, res) => {
  try {
    const count = await bestSellingsBooks.countDocuments();
    if (count > 0) {
      return res.status(400).send({
        message: "New BestSelling Books alreday added",
      });
    }

    const result = await bestSellingsBooks.insertMany(bestSellingsBooksData);
    res.status(201).send({
      message: "Books added sucessfully",
      insertedCount: result.insertedCount,
    });
  } catch (error) {
    res.status(500).send({
      message: "Server error bestselling book not post",
    });
  }
};

//GET Best selling Books

const getBestSellingBooks = async (req, res) => {
  try {
    const result = await bestSellingsBooks.find();
    if (result.length === 0) {
      return res.status(404).send({
        message: "Server Error Bestselling Book is not found DB",
      });
    }

    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: "Server Error Bestselling Book Not Get",
      error: error.message,
    });
  }
};


//GET Best selling Books

const getSingleBestSellingBooks =async (req,res) => {
  try {
    const {id} =req.params
    const result = await bestSellingsBooks.findById(id)
    if(!result){
      return res.status(404).send({
        message: "Error ...books not found",
        error:error.message
      })
    }

    res.status(201).send(result)
    
  } catch (error) {
      res.status(500).send({
      success: false,
      message: "Failed to retrieve Bestselling Books",
      error: error.message,
    });
  }
  
}
module.exports = { postBestSellingBooks, getBestSellingBooks,getSingleBestSellingBooks };
