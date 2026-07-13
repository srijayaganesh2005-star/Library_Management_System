const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Book = require("./models/book");
const User = require("./models/User");

const app = express();

app.use(cors());
app.use(express.json());


// ================= DB =================
mongoose.connect("mongodb://127.0.0.1:27017/booklibrary")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log("DB Error:", err));


// ================= USER =================

// REGISTER
app.post("/register", async (req,res)=>{
try{
const user = new User(req.body);
await user.save();
res.json({message:"User Registered"});
}catch(err){
res.status(500).json({error:"Register failed"});
}
});

// LOGIN
app.post("/login", async (req,res)=>{
try{
const {email,password} = req.body;

const user = await User.findOne({email,password});

if(user){
res.json({success:true, email:user.email});
}else{
res.json({success:false});
}
}catch(err){
res.status(500).json({error:"Login failed"});
}
});


// ================= BOOK =================

// GET ALL BOOKS
app.get("/books", async (req,res)=>{
try{
const books = await Book.find();
res.json(books);
}catch(err){
res.status(500).json({error:"Fetch failed"});
}
});

// ADD BOOK
app.post("/books", async (req,res)=>{
try{
const newBook = new Book(req.body);
const savedBook = await newBook.save();
res.json(savedBook);
}catch(err){
res.status(500).json({error:"Add failed"});
}
});

// ✅ UPDATE BOOK (RETURN BUTTON FIX)
app.put("/books/:id", async (req,res)=>{
try{
const updatedBook = await Book.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
);
res.json(updatedBook);
}catch(err){
res.status(500).json({error:"Update failed"});
}
});

// DELETE BOOK
app.delete("/books/:id", async (req,res)=>{
try{
await Book.findByIdAndDelete(req.params.id);
res.json({message:"Deleted"});
}catch(err){
res.status(500).json({error:"Delete failed"});
}
});


// ================= SERVER =================
app.listen(5000, ()=>{
console.log("Server running on port 5000");
});