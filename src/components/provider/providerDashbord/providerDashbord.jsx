
import LeftsideProvider from './leftsideProvider'
import Rightsideprovider from './rightsideProvider'
import AddEquipment from '../addEquipment/addequipment'
import './provider.css'
import { useState } from 'react'
import Booking from '../booking/Booking'
function ProviderDashbord({setActive}){

const [display, setdisplay]=useState("Dashbord")

if(display === "logout"){

    localStorage.removeItem("loggedinuser")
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
            {display === "dashbord" && <Rightsideprovider/>}
            {display === "booking" &&  <Booking/>}
         
        </div>
    )
}

export default ProviderDashbord