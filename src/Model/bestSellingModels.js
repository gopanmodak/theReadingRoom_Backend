
const mongoose = require("mongoose");

const bestSellingSchema = new mongoose.Schema(
  {
    booksid: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    booksname: {
      type: String,
      required: true,
      trim: true,
    },

    authername: {
      type: String,
      required: true,
      trim: true,
    },

    images: {
      type: [String],
      required: true,
    },

    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0,
    },

    oldPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    newPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    saveAmount: {
      type: Number,
      default: 0,
    },

    stock: {
      type: Number,
      required: true,
      min: 0,
    },

    format: {
      paper: {
        type: Number,
        required: true,
      },
      hardcover: {
        type: Number,
        required: true,
      },
      ebooks: {
        type: Number,
        required: true,
      },
    },

    description: {
      type: String,
      required: true,
    },

    details: {
      pages: {
        type: Number,
        required: true,
      },
      publisher: {
        type: String,
        required: true,
      },
      language: {
        type: String,
        required: true,
      },
      isbn: {
        type: String,
        required: true,
      },
      publicationDate: {
        type: Date,
        required: true,
      },
      dimensions: {
        type: String,
      },
      genre: {
        type: String,
        required: true,
      },
    },

    reviews: [
      {
        reviewer: {
          type: String,
          required: true,
        },
        rating: {
          type: Number,
          min: 0,
          max: 5,
          required: true,
        },
        comment: {
          type: String,
          required: true,
        },
      },
    ],

    whyReadersLoveIt: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const bestSellingsBooks = mongoose.model("BestSellingBook", bestSellingSchema);

module.exports = bestSellingsBooks;
