import { useState } from "react";

function Login({setIsLoggedIn, setUserEmail}){

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [error,setError] = useState("");

const handleLogin = (e)=>{
e.preventDefault();

if(
email === "srijayaganesh2005@gmail.com" &&
password === "1234"
){
setUserEmail(email);
setIsLoggedIn(true);
}else{
setError("Invalid email or password");
}
};

return(

<div className="login-container">

<form className="login-box" onSubmit={handleLogin}>

<h2>Login</h2>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button type="submit">Login</button>

{error && <p className="error">{error}</p>}

</form>

</div>

);

}

export default Login;