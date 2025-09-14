const userModel = require("../models/user.model");

const deleteTodo = (req, res) => {
  const { id } = req.params;
  const { todoId } = req.body;

  userModel.findByIdAndUpdate(
    id,
    { $pull: { todoList: { _id: todoId } } },
    { new: true }
  )
  .then((updatedUser) => {
    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    const { password, ...userData } = updatedUser.toObject();
    res.status(200).json({ message: 'Todo deleted successfully', user: userData });
  })
  .catch((err) => {
    console.error('Error deleting todo:', err);
    res.status(500).json({ message: 'Internal server error' });
  });
}

module.exports = { deleteTodo }