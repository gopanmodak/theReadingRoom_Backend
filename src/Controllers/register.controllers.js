const dotenv = require("dotenv");
dotenv.config();
const bcrypt = require("bcrypt");
const User = require("../Model/user.Schema");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  try {
    const { name, email, password, phone, dateOfBirth, address } = req.body;

    //validation
    if (!name || !email || !password || !phone || !dateOfBirth || !address) {
      return res.status(400).send({
        message: "All fields are required",
        success: false,
      });
    }

    //check if user already exists

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).send({
        message: "User Already exists",
        success: false,
      });
    }

    //hash password
    const salt = await bcrypt.genSalt(Number(process.env.SALT_KEY));
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      phone,
      dateOfBirth,
      address,
    });

    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    res.cookie("accessToken", token, {
      httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    res.status(201).send({
      message: "User registered successfully",
      success: true,
    });
  } catch (error) {
    res.status(500).send({
      message: "Internal server error , Registration Failed.",
      success: false,
      error: error.message,
    });
  }
};
module.exports = register;
