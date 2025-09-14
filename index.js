// list of imports
const express = require('express');
const app = express();
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
dotenv.config();
const userRoutes = require('./routes/user.route')
// list of .env variables
const PORT = process.env.PORT
const URI = process.env.URI

// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/user', userRoutes)

mongoose.connect(URI)
.then((res) =>{
  console.log("Database Connected Successfully");
}).catch((err) =>{
  console.log('cannot connect to database', err);
})

app.listen(PORT, (err) =>{
  if(err){
    console.log('An error occurred:', err);
  }
  console.log('App is running on PORT:', PORT);
})
