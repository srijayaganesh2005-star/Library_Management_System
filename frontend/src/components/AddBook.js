import { useState } from "react";
import api from "../api/api";

function AddBook({refreshBooks}){

const [book,setBook] = useState({
title:"",
author:"",
status:"To Read",
rating:0,
notes:""
});

const handleChange=(e)=>{
setBook({...book,[e.target.name]:e.target.value});
};

const submitBook=async(e)=>{
e.preventDefault();

await api.post("/books",book);

setBook({
title:"",
author:"",
status:"To Read",
rating:0,
notes:""
});

refreshBooks();
};

return(

<div className="form-card">

<h2>Add Book</h2>

<form className="book-form" onSubmit={submitBook}>

<input name="title" placeholder="Title" value={book.title} onChange={handleChange}/>
<input name="author" placeholder="Author" value={book.author} onChange={handleChange}/>

<select name="status" value={book.status} onChange={handleChange}>
<option>To Read</option>
<option>Reading</option>
<option>Completed</option>
</select>

<input name="rating" type="number" value={book.rating} onChange={handleChange}/>

<textarea name="notes" value={book.notes} onChange={handleChange}/>

<button className="add-btn">Add Book</button>

</form>

</div>

);

}

export default AddBook;