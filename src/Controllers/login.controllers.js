const User = require("../Model/user.Schema")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


const login =async (req,res) => {
   try {
    const {email, password} =req.body
     if(!email || !password){
      return res.status(400).send({
        message: "Please fill all the fields"
      })
     }

     // Check if the user exists in the database
     const user = await User.findOne({email});
     if(!user){
      return res.status(400).send({
        message: "User not found. Please register first."
      })
     }

      // Check if the password is correct
      const isPasswordValid = await bcrypt.compare(password, user.password);

      if(!isPasswordValid){
        return res.status(400).send({
          message: "Invalid password. Please try again."
        })
      }

      // Generate a JWT token


      const token = jwt.sign({id:user._id}, process.env.JWT_SECRET_KEY, {expiresIn: "1d"});

     //set the token in a cookie

     res.cookie("accessToken", token, {
        httpOnly: true,
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
     })


     res.status(200).send({
      message: "Login Sucessful"
     })
   } catch (error) {
    res.status(500).send({
      message: "Internal server error.Login Failed"

    })
    
   }

  
}

module.exports = {login}