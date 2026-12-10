// Controllers/newArrivals.js
const newBooksProducts = require("../ApiData/NewArrivals.json");
const newArraivals = require("../Model/NewArrivals.js");

const postNewArrivalsBooks = async (req, res) => {
  try {
    const count = await newArraivals.countDocuments();

    if (count > 0) {
      return res.status(400).send({
        message: "New Arraivals Books alreday added",
      });    
    }


     const result = await newArraivals.insertMany(newBooksProducts);

      res.status(200).send({
        message: "Data added",
        insertedCount: result.insertedCount,
      });
  } catch (error) {
    res.status(500).send({
      message: "Servar error new arraivals book not found",
      error: error.message,
    });
  }
};

module.exports = { postNewArrivalsBooks };
