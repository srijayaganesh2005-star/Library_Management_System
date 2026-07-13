import { useState } from "react";
import AddBook from "./components/AddBook";
import BookList from "./components/BookList";
import SearchBook from "./components/SearchBook";
import Login from "./components/Login";
import "./App.css";

function App(){

const [isLoggedIn,setIsLoggedIn] = useState(false);
const [userEmail,setUserEmail] = useState("");
const [page,setPage] = useState("add");
const [refresh,setRefresh] = useState(false);

const refreshBooks = ()=>{
setRefresh(!refresh);
};

// 🔐 LOGIN CHECK
if(!isLoggedIn){
return <Login setIsLoggedIn={setIsLoggedIn} setUserEmail={setUserEmail} />;
}

return(

<div>

<nav className="navbar">

<div className="logo-box">📚 Book Library</div>

<ul className="nav-links">
<li className="nav-btn" onClick={()=>setPage("add")}>Add Book</li>
<li className="nav-btn" onClick={()=>setPage("view")}>View Books</li>
<li className="nav-btn" onClick={()=>setPage("search")}>Search Book</li>
</ul>

</nav>

<div className="content">

{page === "add" && (
<AddBook 
refreshBooks={refreshBooks} 
userEmail={userEmail} 
/>
)}

{page === "view" && <BookList refresh={refresh} />}

{page === "search" && <SearchBook />}

</div>

</div>

);

}

export default App;