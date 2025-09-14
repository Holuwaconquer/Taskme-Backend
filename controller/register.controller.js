const userModel = require("../models/user.model");

const RegisterUser =  (req, res) =>{
  const userData = req.body
  console.log("Registering user with data:", userData);
  const user =  new userModel(req.body)
  user.save()
  .then((result) =>{
    console.log("User registered successfully:", result);
    res.status(201).json({
      status: true,
      message: 'User registered successfully',
      user: result
    })
  })
  .catch((err) =>{
    console.error("Error saving user:", err);
    res.status(500).json({message: "Internal server error"});
  })
}

module.exports = { RegisterUser }