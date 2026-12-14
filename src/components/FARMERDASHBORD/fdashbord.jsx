import React, { useState } from "react";
import './fdashbord.css'
import LeftsideDashboard from "./leftSideDashboard";
import RightsideDashboard from "./RightsideDashboard";
import Task from "./Create task/Task";
import Maintask from "./Create task/mainTask";
import Matching from "./matching Result/Matching";
import Register from "../REGISTERPAGE/registerpage";

function FarmerDashbord(props){

    const [showtask ,setshowtask]=useState("dashbord")
    console.log(props)
  
    if(showtask === "logout"){

        localStorage.removeItem("loggedinuser")
        localStorage.removeItem("newdata")
    }
    
    return(
        <div className="farmerDashbord">
       
         
    
             <LeftsideDashboard data={props} 
               onTask={()=>setshowtask("task")}
               onMatching={()=>setshowtask("matching")}
               onDashbord = {()=>setshowtask("dashbord")}
               onLogout = {()=>setshowtask("logout")}
             />
             {showtask === "dashbord" && <RightsideDashboard data={props}/>}
             {showtask === "task" && <Task data={props}/>}
             {showtask === "matching" && <Matching/>}
             
             

             
             
          
           
           
        </div>
    )
}

export default FarmerDashbord