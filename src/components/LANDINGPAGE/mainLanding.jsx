
import React, { useState } from "react"
import Login from "../loginpage/login"
import Register from "../REGISTERPAGE/registerpage"
import LandingPage from "./landingpage"
import Header from "../HEADER/header"

function Mainlanding(){

    const [showpage , setpage]=useState("landingpage")
    console.log(showpage)

    return(
        <div className="main"></div>
    )
        
}

export default Mainlanding