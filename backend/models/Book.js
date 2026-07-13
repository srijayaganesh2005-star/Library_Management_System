const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
title: String,
author: String,
status: String,
rating: Number,
notes: String,
borrowed: Boolean,
borrowedBy: String
});

module.exports = mongoose.model("Book", BookSchema);