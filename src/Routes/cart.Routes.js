
const express = require("express");
const router = express.Router();

const {
  addToCart,
  getCart,
  updateCartQuantity,
  removeCartItem,
} = require("../Controllers/cartController");

const authMiddleware = require("../Middleware/authMiddleware");

// Add to Cart
router.post("/add", authMiddleware, addToCart);

// Get Cart
router.get("/", authMiddleware, getCart);

// Update Quantity
router.patch("/update/:itemId", authMiddleware, updateCartQuantity);

// Remove Item
router.delete("/remove/:itemId", authMiddleware, removeCartItem);

module.exports = router;
