const userModel = require("../models/user.model");

const updateTodo = (req, res) => {
 const { id } = req.params;
 console.log(req.body);
 const { title, description, todoId } = req.body;

 userModel.findByIdAndUpdate(
  { _id: id, "todoList._id": todoId }, 
  {
    $set: {
      "todoList.$.title": title,
      "todoList.$.details": description 
    }
  },
  { new: true }
)
  .then((updatedUser) => {
    if (!updatedUser) {
      return res.status(404).json({ message: "User or Todo not found" });
    }
    res.status(200).json({ 
      message: "Todo updated successfully", 
      user: updatedUser 
    });
  })
  .catch((err) => {
    console.error("Error updating todo:", err);
    res.status(500).json({ message: "Internal server error" });
  });

}

module.exports = { updateTodo }