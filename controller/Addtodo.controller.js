const userModel = require("../models/user.model");

const addTodo = (req, res) => {
  const { id } = req.params;

  userModel.findByIdAndUpdate(
    id,
    { $push: { todoList: req.body } },
    { new: true }
  )
  .then((updatedUser) => {
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    const { password, ...userData } = updatedUser.toObject();
    res.status(200).json({ message: 'Todo added successfully', user: userData });
  })
  .catch((err) => {
    console.error('Error adding todo:', err);
    res.status(500).json({ message: 'Internal server error' });
  });
}

module.exports = { addTodo }