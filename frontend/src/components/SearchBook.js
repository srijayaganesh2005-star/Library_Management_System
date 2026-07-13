import { useEffect, useState } from "react";
import api from "../api/api";

function SearchBook(){

const [books,setBooks] = useState([]);
const [search,setSearch] = useState("");

useEffect(()=>{
fetchBooks();
},[]);

const fetchBooks = async()=>{
const res = await api.get("/books"); // IMPORTANT
setBooks(res.data);
};

// 🔥 SEARCH ONLY BY TITLE
const filteredBooks = books.filter(book =>
book.title.toLowerCase().includes(search.toLowerCase())
);

return(

<div>

<h2 style={{textAlign:"center", color:"white"}}>
🔍 Search Book by Title
</h2>

<input
type="text"
placeholder="Enter book title..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
style={{
display:"block",
margin:"20px auto",
padding:"12px",
width:"300px",
borderRadius:"10px",
border:"none"
}}
/>

<div className="table-box">

<table className="book-table">

<thead>
<tr>
<th>Title</th>
<th>Author</th>
<th>Status</th>
<th>Rating</th>
<th>Notes</th>
</tr>
</thead>

<tbody>

{filteredBooks.length > 0 ? (
filteredBooks.map(book=>(
<tr key={book._id}>
<td>{book.title}</td>
<td>{book.author}</td>
<td>{book.status}</td>
<td>⭐ {book.rating}</td>
<td>{book.notes}</td>
</tr>
))
) : (
<tr>
<td colSpan="5" style={{textAlign:"center"}}>
No matching books found ❌
</td>
</tr>
)}

</tbody>

</table>

</div>

</div>

);

}

export default SearchBook;