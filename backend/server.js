const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentPortal")
.then(()=>console.log("MongoDB Connected"));

app.use("/api", require("./routes/auth"));
app.use("/api", require("./routes/tasks"));
app.use("/api", require("./routes/notes"));

// FILE UPLOAD
const storage = multer.diskStorage({
  destination:(req,file,cb)=> cb(null,"uploads/"),
  filename:(req,file,cb)=> cb(null, Date.now()+path.extname(file.originalname))
});

const upload = multer({storage});

const Note = require("./models/Note");

app.post("/api/uploadNote", upload.single("file"), async(req,res)=>{
  await Note.create({
    userId:req.body.userId,
    file:req.file.filename
  });
  res.send("Uploaded");
});

app.use("/uploads", express.static("uploads"));

app.listen(5000,()=>console.log("Server running"));