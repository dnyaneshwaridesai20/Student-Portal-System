const express = require("express");
const router = express.Router();
const User = require("../models/User");

router.post("/register", async(req,res)=>{
  await User.create(req.body);
  res.send("Registered");
});

router.post("/login", async(req,res)=>{
  const {username,password} = req.body;

  const user = await User.findOne({username});
  if(!user) return res.status(400).send("User not found");

  if(user.password !== password)
    return res.status(400).send("Wrong password");

  res.json(user);
});

module.exports = router;