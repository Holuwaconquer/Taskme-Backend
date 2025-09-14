const express = require('express');
const { RegisterUser } = require('../controller/register.controller');
const { LoginUser } = require('../controller/login.controller');
const { UserDashboard } = require('../controller/dashboard.controller');
const { addTodo } = require('../controller/Addtodo.controller');
const { deleteTodo } = require('../controller/Deletetodo.controller');
const { updateTodo } = require('../controller/Updatetodo.controller');
const router = express.Router();

router.post('/register', RegisterUser)
router.post('/login', LoginUser)
router.get('/dashboard', UserDashboard)
router.put('/addTodo/:id', addTodo)
router.put('/deleteTodo/:id', deleteTodo)
router.put('/updateTodo/:id', updateTodo)
module.exports = router