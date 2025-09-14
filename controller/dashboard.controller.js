const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');

const UserDashboard = (req, res) =>{
  const token = req.headers.authorization.split(' ')[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      console.log(err);
      res.status(401).json({ message: 'token is not valid', err: err });  
    }else{
      const userId = decoded.id
      userModel.findById(userId)
      .then((result) => {
        if (!result) {
          return res.status(404).json({ message: 'User not found' });
        }
        const {password, ...userData} = result.toObject();
        res.status(200).json({ message: 'token is valid', user: userData });
      })
      .catch((err) => {
        console.error('Error finding user:', err);
        res.status(500).json({ message: 'Internal server error' });
      });
    }
  });
}

module.exports = { UserDashboard }