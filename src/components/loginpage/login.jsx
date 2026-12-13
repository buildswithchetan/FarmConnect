import Header from "../HEADER/header"
import './login.css'
import Leftside from "./leftside-login"
import Rightside from "./rightLogin"
import { useState } from "react"
import FarmerDashbord from "../FARMERDASHBORD/fdashbord"
import ProviderDashbord from "../provider/providerDashbord/providerDashbord"

function Login({setActive}){

    

const [userRole , setRole]=useState(()=>{
   
const   saved = localStorage.getItem("loggedinuser")

try{
  const parsed =  saved ? JSON.parse(saved):null
  return parsed?.role || ""
}catch{
    return null
}

    
})

const [user ,setuser]=useState(()=>{

const saved = localStorage.getItem("loggedinuser")

try{
  return saved ? JSON.parse(saved):null
}catch{
    return null
}
    

})

console.log(user)


    if(user && userRole === "farmer"){
      return <FarmerDashbord user={user}/>
    }
    if(user && userRole === "provider"){

        return <ProviderDashbord user={user} setActive={setActive}/>
    }


    return(
       
        
       
        <div className="login">
            <Header/>
            <div className="login-divide">

                <div className="left">
                
               <Leftside/>
               </div>
               <div className="right">
               <Rightside setuser={setuser}
                 setRole={setRole}
                
                />

                </div>
                  
               
            </div>
        </div>
       
        
        
    )
}
        
        
        
    
    



export default Login