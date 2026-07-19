const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

router.get("/notes/:id", async(req,res)=>{
  res.json(await Note.find({userId:req.params.id}));
});

module.exports = router;