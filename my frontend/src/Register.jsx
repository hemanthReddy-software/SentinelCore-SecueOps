import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "./AuthContext";
import "./Auth.css";

function Register() {

    const { register } = useAuth();

    const [username,setUsername]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [confirm,setConfirm]=useState("");

    const submit=(e)=>{

        e.preventDefault();

        if(password!==confirm){
            alert("Passwords do not match");
            return;
        }

        register(username,email,password);

    }

    return(

<div className="auth-container">

<div className="auth-card">

<h1>Create Account</h1>

<p>Register to SecureOps</p>

<form onSubmit={submit}>

<input
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
required
/>

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

<input
type="password"
placeholder="Confirm Password"
value={confirm}
onChange={(e)=>setConfirm(e.target.value)}
required
/>

<button>
Register
</button>

</form>

<span>

Already have account?

<Link to="/login">

 Login

</Link>

</span>

</div>

</div>

    )

}

export default Register;