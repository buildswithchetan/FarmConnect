
import { useNavigate } from "react-router-dom";

import React from "react";
import './header.css'
import Login from "../loginpage/login";
import { usemycontext } from "../context api/Mycontext";



function Header({setActive}){

  console.log(setActive)

  


  return (
    <div className="header">
  
        <div className="h-left">
            <h3>farmConnect</h3>
        </div>
        <div className="h-right">
            <div className="h-r-1">
            <a href="">Home</a>
            <a href="">About</a>
            <a href="">Feactures</a>
            <a href="">Contact</a>
           </div> 
           
           <div className="h-r-2">
            <button onClick={()=>setActive("login")}>Login</button>
            <button  className="reg" onClick={()=>setActive("register")}>Register</button>
           </div>
        </div>
    </div>
  )

}
export default Header