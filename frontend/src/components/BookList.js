import { useEffect, useState } from "react";
import api from "../api/api";

function BookList({refresh}){

const [books,setBooks] = useState([]);

useEffect(()=>{
getBooks();
},[refresh]);

// ✅ RETURN BOOK
const returnBook = async(id)=>{
await api.put("/books/"+id,{
status:"Available"
});
getBooks();
};

// ✅ GET BOOKS
const getBooks = async()=>{
const res = await api.get("/books");
setBooks(res.data);
};

// ✅ DELETE BOOK
const deleteBook = async(id)=>{
await api.delete("/books/" + id);
getBooks();
};

return(

<div className="book-container">

<h2 className="title">📚 My Books</h2>

<div className="table-box">

<table className="book-table">

<thead>
<tr>
<th>Title</th>
<th>Author</th>
<th>Status</th>
<th>Rating</th>
<th>Notes</th>
<th>Action</th>
</tr>
</thead>

<tbody>

{books.map((book)=>(
<tr key={book._id}>

<td>{book.title}</td>
<td>{book.author}</td>

<td>
<span className={`badge ${book.status.replace(" ","")}`}>
{book.status}
</span>
</td>

<td>⭐ {book.rating}</td>

<td className="notes">{book.notes}</td>

{/* ✅ ONLY ONE ACTION COLUMN */}
<td>
  

<button 
className="delete-btn"
onClick={()=>deleteBook(book._id)}
>
Delete
</button>

<button 
className="return-btn"
onClick={()=>returnBook(book._id)}
>
Return
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

</div>

);

}

export default BookList;