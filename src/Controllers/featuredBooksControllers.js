const featuredBooks = require("../Model/FeaturedBooksModels");
const featureBooksData = require("../ApiData/FeaturedBooks.json");

//POST
const postFeaturedBooks = async (req, res) => {
  try {
    const count = await featuredBooks.countDocuments();
    if (count > 0) {
      return res.status(404).send({
        message: "Featured Books Already Added",
        sucess: false,
      });
    }
    const result = await featuredBooks.insertMany(featureBooksData);
    res.status(201).send({
      message: "Books Added sucessfully",
      insertedCount: result.insertedCount,
    });
  } catch (error) {
    res.status(500).send({
      message: "Server Error Featured Book Not POST",
    });
  }
};

//GET
const getFeaturedBooks = async (req, res) => {
  try {
    const result = await featuredBooks.find();

    if (result.length === 0) {
      return res.status(404).send({
        message: "Server Error Featured Books Is Not Found DB",
        sucess: false,
      });
    }
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: "Server Error Featured Book Not GET",
    });
  }
};

//GET singel Books

const getSingleFeaturedBooks = async (req, res) => {
  try {
    const {id} =req.params
    const result = await featuredBooks.findById(id)
     if (!result) {
      return res.status(404).send({
        message: "Error ...Featured Books Not Found",
        error: error.message,
      });
    }

    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: "Server Error Single Featured Book Not GET",
    });
  }
};

module.exports = {
  postFeaturedBooks,
  getFeaturedBooks,
  getSingleFeaturedBooks,
};
