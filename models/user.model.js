const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

const todoListSchema = new mongoose.Schema({
  title: {type:String},
  description: {type:String},
  dateCreated: {type:Date, default: Date.now}
})
const UserSchema = new mongoose.Schema({
  username: {type:String, required:true, unique:true},
  email: {type:String, required:true, unique:true},
  password:{type:String, required:true},
  createdAt:{type:Date, default: Date.now},
  todoList: [ todoListSchema ]
})

const saltRounds = 10;
UserSchema.pre('save', function(next){
  if(!this.isModified('password')) return next(); 

  bcrypt.hash(this.password, saltRounds, (err, hashedPassword) =>{
    if(err){
      console.log('Error while hashing password:', err);
      next(err);
    }else{
      this.password = hashedPassword
      next();
    }
  })
})

UserSchema.methods.validatePassword = async function(password){
  return await bcrypt.compare(password, this.password);
}

const userModel = mongoose.model('User', UserSchema)

module.exports = userModel