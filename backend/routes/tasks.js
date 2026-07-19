const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

router.post("/addTask", async(req,res)=>{
  await Task.create(req.body);
  res.send("Added");
});

router.get("/tasks/:id", async(req,res)=>{
  res.json(await Task.find({userId:req.params.id}));
});

router.delete("/deleteTask/:id", async(req,res)=>{
  await Task.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

router.put("/updateTask/:id", async(req,res)=>{
  await Task.findByIdAndUpdate(req.params.id,{status:"completed"});
  res.send("Done");
});

router.put("/editTask/:id", async(req,res)=>{
  await Task.findByIdAndUpdate(req.params.id,{task:req.body.task});
  res.send("Edited");
});

module.exports = router;