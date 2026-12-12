
import LeftsideProvider from './leftsideProvider'
import Rightsideprovider from './rightsideProvider'
import AddEquipment from '../addEquipment/addequipment'
import './provider.css'
import { useState } from 'react'
function ProviderDashbord({setActive}){

const [display, setdisplay]=useState("Dashbord")

function logout(){

    localStorage.removeItem("loggedinuser")

    setActive("login")
}

    return(
        <div className="provider">
            <LeftsideProvider
            
             oncreate={()=>setdisplay("add")}
             onDashbord = {()=>setdisplay("dashbord")}
             onLogout ={logout}
            
            
            />
            {display === "add" && <AddEquipment/>}
            {display === "dashbord" && <Rightsideprovider/>}
            
        </div>
    )
}

export default ProviderDashbord