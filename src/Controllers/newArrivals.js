// Controllers/newArrivals.js
const newBooksProducts = require("../ApiData/NewArrivals.json");
const newArrivalsBooks = require("../Model/NewArrivals.js");

//Post newArrivalsBooks
const postNewArrivalsBooks = async (req, res) => {
  try {
    const count = await newArrivalsBooks.countDocuments();

    if (count > 0) {
      return res.status(400).send({
        message: "New Arraivals Books Alreday Added",
        sucess:false
      });
    }

    const result = await newArrivalsBooks.insertMany(newBooksProducts);

    res.status(200).send({
      message: "Data Added",
      insertedCount: result.insertedCount,
    });
  } catch (error) {
    res.status(500).send({
      message: "Servar Error POST New Arraivals Book Not Found",
      error: error.message,
    });
  }
};

//Get newArrivalsBooks
const getNewArrivalsBooks = async (req, res) => {
  try {
    const result = await newArrivalsBooks.find();
    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: "Servar Error GET New Arraivals Book Not Found",
      error: error.message,
    });
  }
};

//Get single newArrivalsBooks
const getSingleNewArrivalsBooks = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await newArrivalsBooks.findById(id);

    if (!result) {
      return res.status(404).send({
        message: "New Arrivals Book Not Found",
        sucess:false
      });
    }

    res.status(200).send(result);
  } catch (error) {
    res.status(500).send({
      message: "Servar Error GET SINGLE New Arraivals Book Not Found",
    });
  }
};

module.exports = {
  postNewArrivalsBooks,
  getNewArrivalsBooks,
  getSingleNewArrivalsBooks,
};
