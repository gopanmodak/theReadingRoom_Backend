
const Cart = require("../Model/cartModels");
const Book = require("../Model/NewArrivals");

// Calculate Total Price
const calculateTotal = (cart) => {
  cart.totalPrice = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
};

// 1. Add To Cart
const addToCart = async (req, res) => {
  try {
    const { bookId, format, quantity = 1 } = req.body;

    const book = await Book.findById(bookId);

    if (!book) {
      return res.status(404).send({ message: "Book not found" });
    }

    if (!book.format[format]) {
      return res.status(400).send({ message: "Invalid format" });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) =>
        item.book.toString() === bookId &&
        item.format === format
    );

    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.items.push({
        book: book._id,
        booksid: book.booksid,
        booksname: book.booksname,
        image: book.images[0],
        author: book.authername,
        format,
        price: book.format[format],
        quantity: Number(quantity),
      });
    }

    const item = cart.items.find(
      (item) =>
        item.book.toString() === bookId &&
        item.format === format
    );

    if (item.quantity > book.stock || item.quantity < 1) {
      return res.status(400).send({
        message: "Invalid quantity or insufficient stock",
      });
    }

    item.price = book.format[format];

    calculateTotal(cart);
    await cart.save();

    res.status(200).send({
      message: "Added to cart successfully",
      cart,
    });

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


// 2. Get Cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    res.status(200).send({
      cart: cart || { items: [], totalPrice: 0 },
    });

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


// 3. Update Quantity
const updateCartQuantity = async (req, res) => {
  try {
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).send({ message: "Cart not found" });
    }

    const item = cart.items.id(req.params.itemId);

    if (!item) {
      return res.status(404).send({ message: "Item not found" });
    }

    const book = await Book.findById(item.book);

    if (!book || quantity < 1 || quantity > book.stock) {
      return res.status(400).send({
        message: "Invalid quantity or insufficient stock",
      });
    }

    item.quantity = Number(quantity);
    item.price = book.format[item.format];

    calculateTotal(cart);
    await cart.save();

    res.status(200).send({
      message: "Quantity updated successfully",
      cart,
    });

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


// 4. Remove Cart Item
const removeCartItem = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).send({ message: "Cart not found" });
    }

    cart.items.pull({ _id: req.params.itemId });

    calculateTotal(cart);
    await cart.save();

    res.status(200).send({
      message: "Item removed successfully",
      cart,
    });

  } catch (error) {
    res.status(500).send({ message: error.message });
  }
};


module.exports = {
  addToCart,
  getCart,
  updateCartQuantity,
  removeCartItem,
};
