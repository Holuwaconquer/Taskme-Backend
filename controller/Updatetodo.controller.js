const userModel = require("../models/user.model");

const updateTodo = (req, res) => {
 const { id } = req.params;

 userModel.findByIdAndUpdate(
  id,
  {}
 )

}

module.exports = { updateTodo }