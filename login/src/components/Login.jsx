import React from "react";
import './login.css'
import Welcome from "./Welcome";

export default function(){
    return(
    <>
    <div className="out"><h1>Login</h1>
    <div className="login">
        <label className="one">Username</label>
        <input type="text" className="two" />
        <label className="three">Password</label>
        <input type="Password" required='true' className="four"/>
    </div>
    <button className="five" onClick={()=>{alert("logged in successfully")}}>Login</button>
    </div>
    </>
    )
}