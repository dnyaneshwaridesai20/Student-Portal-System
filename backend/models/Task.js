const mongoose = require("mongoose");

module.exports = mongoose.model("Task",{
  userId:String,
  task:String,
  dueDate:String,
  status:{type:String,default:"pending"}
});