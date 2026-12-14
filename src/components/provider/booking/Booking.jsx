import { useState } from "react"
import './booking.css'
function Booking(){



const data = JSON.parse(localStorage.getItem("tasks")) ||[]
    
console.log(data)

    return(
       <div className="booking">

         <div className="caption">

        <h2>Farmer requirement </h2>
           <h4> Be there when farmers need you</h4>
           <p>Farmers in your area are looking for the right equipment to get their farming work done . Explore their requirements , connect with farmers , and offer your services when you are available</p>

           <h6>every request is an opportunity</h6>
           <p>Help Farmers find the equipment they need while growing your own service opportunity</p>

           <h6>Connect support grow </h6>
           <p>Discover nearby farming needs and make your equipment available to those who need it </p>

           </div>

        {data.length > 0 ?
        
        
        <table>
            <tr>
            <th>Farmer name </th>
            <th>Mobile number</th>
            <th> Equipment</th>
            <th>Crop</th>
            <th>Location</th>
            <th>Area</th>

            </tr>
            {data.map((e)=>{

                return (
                 <>
                    <tr>
                    <td>{e.name}</td>
                    <td>{e.mobile}</td>
                    <td>{e.equipment}</td>
                    <td>{e.cropTypes}</td>
                    <td>purnad</td>
                    <td>{e.area}</td>
                    
                    </tr>
                    </>
                )
            })}


        </table>

        :
        
        <div className="data">
             <h3>abhi data nahi hai</h3>
       
            <h4>Sample of data table</h4>
              <table>
            <tr>
            <th>Farmer name </th>
            <th>Mobile number</th>
            <th> Equipment</th>
            <th>Crop</th>
            <th>Location</th>
            <th>Area</th>

            </tr>
            <tr>
                <td>chetan patil</td>
                <td>9699473328</td>
                <td>tractor </td>
                <td>Banana</td>
                <td>purnad</td>
                <td>3</td>
            </tr>
            </table>
        </div>
    
    }
       </div>
    )
}

export default Booking