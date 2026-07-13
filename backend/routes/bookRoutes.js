const express = require("express");
const router = express.Router();
const Book = require("../models/book");

// GET all books
router.get("/books", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});

// ADD book
router.post("/books", async (req, res) => {
  const book = new Book(req.body);
  await book.save();
  res.json(book);
});

// DELETE book
router.delete("/books/:id", async (req, res) => {
  await Book.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// RETURN book (UPDATE)
router.put("/books/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      { status: "Returned" },
      { new: true }
    );
    res.json(updatedBook);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;