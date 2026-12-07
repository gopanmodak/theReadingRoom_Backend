const logoutMe = async (req, res) => {
try {
  res.clearCookie('accessToken',{
      httpOnly: true,
      secure: false,
            sameSite: "lax",


    })
    res.status(200).send({
      sucess:true,
      message: "Logout Successfully",
    })
  
} catch (error) {
  res.status(500).send({
    message:"Logout Error...Something Went Worng"
  })
  
}
};

module.exports = { logoutMe };
