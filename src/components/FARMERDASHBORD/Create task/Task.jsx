import { useState } from "react"
import'./create.css'
import LeftsideDashboard from "../leftSideDashboard"

function Task(props){
    console.log(props)

    const [formdata,setformdata]=useState({
        
        name : props.data.user.name,
        mobile :props.data.user.mobile,
        cropTypes:"",
        TaskType:"",
        area:" ",
        requireDate:"",
        equipment : ""
    })
 const cropTypes = ['wheat','Rice','Cotton','Onion','soyabean']
 const TaskType = ['ploughing','Sowing','irrigation','transportation','other']
 const equipment = ['Tractor','Rotavator','Harvestor','JCB','Tractor Trolly']

 console.log(formdata)
 console.log(cropTypes)

 function data(){
   
    let oldtask = JSON.parse(localStorage.getItem("tasks") || "[]")
    
    oldtask.push(formdata)
    localStorage.setItem("tasks", JSON.stringify(oldtask))
    
    alert("task added sucessfully ")
    console.log(formdata)
 }
    return(

        <div className="task">
           
           <div className="top">
           <h3>Create Farming Task</h3>
           <p>Tell us what you need, and we find the best matches for you </p>
           </div>

           <div className="list">
            <div className="l1">
            <label htmlFor="">Crop Type</label>
            <select name="croptype" 
            value={formdata.cropTypes}
             onChange={(e)=>{
                
                setformdata({
                    ...formdata,
                    cropTypes: e.target.value
             })
            }
            }>
                <option value="">select Crop type</option>
                {cropTypes.map((crop)=>{
                     return <option value={crop}>{crop}</option>
                })}
            </select>
            </div>
            <div className="l2">
            <label>Task Type </label><br />
            <select name="taskType"
             value={formdata.TaskType}
              onChange={(e)=>{
                setformdata({
                    ...formdata,
                    TaskType: e.target.value
              })
            }}>
              
              <option htmlFor="">select Task type</option>
                {TaskType.map((Task)=>{
                   
                   return  <option value={Task}>{Task}</option>
                    
                })}
            </select>
            </div>
           </div>

           <div className="area">
           <div className="a-1">
            <label >Area (In Acres)</label><br />
            <input type="text" placeholder="Enter area in acres" value={formdata.area} onChange={(e)=>{
                setformdata({
                    ...formdata,
                    area: e.target.value
            })
            }} />
            </div>
            <div className="a-2">
            
            <label htmlFor="">Required Date</label><br />
            <input type="Date" name="" value={formdata.value}  onChange={(e)=>{

                setformdata({
                    ...formdata,
                    requireDate:e.target.value
                })
            }}/>
            
            </div>
           </div>
  
           <div className="equpment">
          <label htmlFor="">Required Equpment Service</label><br />
          <select name="equpment" className="eqip"
            value={formdata.equipment}
            onChange={(e)=>{

                setformdata({
                    ...formdata,
                    equipment:e.target.value
                })
            }}
          >

            <option value="">Select equipment</option>
            {equipment.map((e)=>{
                 return <option value={e}>{e}</option>
            })}
          </select>
          </div>
         
           <button type="submit" onClick={data}>Find Matching Equipment</button>

          
        </div>
    )
}

export default Task