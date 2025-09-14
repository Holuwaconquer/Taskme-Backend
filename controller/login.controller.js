const userModel = require("../models/user.model");
const jwt = require('jsonwebtoken');

const LoginUser = async (req, res) =>{
  const { username, password } = req.body;
  try {
    const user = await userModel.findOne({username: username});
    if(user){
      const isMatch = await user.validatePassword(password);
      if(isMatch){
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '10h' });
        console.log('password matched', token)
        res.status(200).json({
          status: true,
          token: token
        })
      }else{
        console.log('password does not match')
        res.status(401).json({
          status: false,
        })
      }
    }else{
      res.status(404).json({
        status: false,
        message: "User not found"
      })
    }
  }catch(err){
    console.error("Error finding user:", err);
    res.status(500).json({message: "Internal server error"});
  }
}

module.exports = { LoginUser }