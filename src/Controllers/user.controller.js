const User = require("../Model/user.Schema")

const getSingleUser =async (req,res) => {
try {
  const user = await User.findById(req.user.id).select('-password')
  if(!user){
    return res.status(404).send({
    message:"User not found",
    sucess:false
  })
  }
   return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      user: user,
    });

  
} catch (error) {
  res.status(200).send({
    message:error.message
  })
  
}
  
}
module.exports={getSingleUser}