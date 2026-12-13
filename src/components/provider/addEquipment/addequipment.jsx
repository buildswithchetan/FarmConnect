import { useState } from "react"
import './addeqipment.css'


function AddEquipment(){
    const user = JSON.parse(localStorage.getItem("loggedinuser"))

    const [providerData, setproviderData] = useState({
        equipment :"",
        brand:"",
        charges :"",
        chargesType : "",
        location :"",
        availabilty:"",
        date :"",
        name : user.name,
        mobile:user.mobile

    })
    const equipment = ['Tractor','Rotavator','Harvestor','JCB','Tractor Trolly']

    function add(){

        let oldEquipment = JSON.parse(localStorage.getItem("pTask") || "[]")
    
    oldEquipment.push(providerData)
    localStorage.setItem("pTask", JSON.stringify(oldEquipment))
    
    alert("task added sucessfully ")
    console.log(providerData)

    }

    return(
        <div className="addequipment">
              <h3>Add new Equipment </h3>

              <div className="Ename">
                
                <label htmlFor="">Equipment Name </label><br />
                <select name="equipment" 
                   
                   value={providerData.equipment}
                   onChange={(e)=>{

                setproviderData({
                    ...providerData,
                    equipment : e.target.value
                })
                   }}
                
                >

                <option value="">select equipment</option>
                {equipment.map((e)=>{

                    return <option value={e}>{e}</option>
                })}
                </select>
              </div>
              <div className="model">

                <label htmlFor="brand">equipment Brand / Model</label><br />
                <input type="text" name="brand" 
                placeholder="e.g. Mahindra 575 DI"
                value={providerData.brand}
                onChange={(e)=>{

                    setproviderData({
                        ...providerData,
                        brand:e.target.value
                    })
                }}
                
                />
              </div>

              <div className="charges">

                <div className="c1">
                <label htmlFor="">charges</label><br />
                <input type="number" 
                 value={providerData.charges}
                 onChange={(e)=>{

                    setproviderData({
                        ...providerData,
                        charges:e.target.value
                    })
                 }}
                
                />
                <br />
                </div>
                <div className="c2">

                <label htmlFor="per acre">
                    <input type="radio" 
                    name="charge"
                     id="acre" 
                    value="per acre"
                    checked={providerData.chargesType==="per acre"}

                    onChange={(e)=>{

                        setproviderData({
                            ...providerData,
                            chargesType:e.target.value
                        })
                    }}
                     
                     />
                    per acre
                </label>

                <label htmlFor="per hour">
                    <input type="radio"
                     name="charge" 
                     id="hour" 
                     value="per hour"
                      checked={providerData.chargesType==="per hour"}
                     onChange={(e)=>{

                        setproviderData({

                            ...providerData,
                            chargesType:e.target.value
                        })
                     }}
                     
                     />
                    per hour
                </label>

                <label htmlFor="per day">
                    <input type="radio"
                     name="charge"
                      id="day" 
                    value="per day"
                     checked={providerData.chargesType==="per day"}
                    onChange={(e)=>{
                         console.log(e)
                        setproviderData({
                            ...providerData,
                            chargesType:e.target.value
                        })
                    }}
                
                      
                      />
                     per day
                </label>
                </div>
              </div>

              <div className="location">

                <label htmlFor="">Village / location </label><br />
                <input type="text" placeholder="enter village Name "
                value={providerData.location}
                onChange={(e)=>{

                    setproviderData({
                        ...providerData,
                        location :e.target.value
                    })
                }}
                
                
                />
              </div>

              <div className="availability">
                <label htmlFor="available" >
                    <input type="radio" 
                    name="availabilty" 
                    id="available" 

                    value="available"
                    checked={providerData.availabilty==="available"}
                    onChange={(e)=>{

                        setproviderData({
                            ...providerData,
                            availabilty:e.target.value
                        })
                    }}
                    />
                    Available

                    
                </label>

                <label htmlFor="">
                    <input type="radio" 
                    name="availabilty" id="notavailable" 

                    value="not available"
                    checked={providerData.availabilty==="not available"}
                    onChange={(e)=>{

                        setproviderData({
                            ...providerData,
                            availabilty:e.target.value
                        })
                    }}
                    />

                    Not available


                </label>
              </div>
              <div className="date">
                <label htmlFor="">DAte </label>
                <input type="date"
                  value={providerData.date}
                  onChange={(e)=>{

                    setproviderData({
                        ...providerData,
                        date:e.target.value
                    })
                  }}
                
                />
              </div>

              <button  type ="submit" onClick={add}>Add</button>
        </div>
    )
}

export default AddEquipment