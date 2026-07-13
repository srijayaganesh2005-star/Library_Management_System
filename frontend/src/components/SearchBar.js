import {useState} from "react";

function SearchBar({setSearch}){

return(

<input
placeholder="Search Books"
onChange={(e)=>setSearch(e.target.value)}
/>

);

}

export default SearchBar;