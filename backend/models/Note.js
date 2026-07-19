const mongoose = require("mongoose");

module.exports = mongoose.model("Note",{
  userId:String,
  file:String
});