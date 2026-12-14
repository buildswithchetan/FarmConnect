
import LeftsideProvider from './leftsideProvider'
import Rightsideprovider from './rightsideProvider'
import AddEquipment from '../addEquipment/addequipment'
import './provider.css'
import { useState } from 'react'
import Booking from '../booking/Booking'
function ProviderDashbord({setActive,user} ){

    console.log(user)

const [display, setdisplay]=useState("Dashbord")

if(display === "logout"){

    localStorage.removeItem("loggedinuser")
    localStorage.removeItem("newptask")
    setActive("login")

    
}

    return(
        <div className="provider">
            <LeftsideProvider
            
             oncreate={()=>setdisplay("add")}
             onDashbord = {()=>setdisplay("dashbord")}
             onLogout ={()=>setdisplay("logout")}
             onBooking = {()=>setdisplay("booking")}
            
            
            />
            {display === "add" && <AddEquipment/>}
            {display === "dashbord" && <Rightsideprovider user={user}/>}
            {display === "booking" &&  <Booking/>}
         
        </div>
    )
}

export default ProviderDashbord