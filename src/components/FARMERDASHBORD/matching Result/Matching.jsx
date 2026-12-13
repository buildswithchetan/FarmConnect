import { useContext, useState } from "react"
import './matching.css'
import { usemycontext } from "../../context api/Mycontext"
import Matchdetails from "./matchdetails"
function Matching(){
 
    const [selectdData,setselectdData] = useState(null)

    const [selectdetails , setdetails]=useState(false)
    const [ptask,setptask]=useState(()=>{
        
        const provider = localStorage.getItem("pTask")

        return provider ?JSON.parse(provider):[]
    })



   
    
    
    return(
        <div className="matching">
            <h2>Matching Result</h2>
            <div className="m-1">
                <div className="m-0">
                     <div className="icon"></div>
                    <div className="tool">
                    <h3 className='tt'>Active Tools</h3>
                    </div>
                </div>

                <div className="m-0">
                    
                     <div className="icon"></div>
                    <div className="tool">
                    <h3 className='tt'>Active Tools</h3>
                    </div>
                    
                </div>
                <div className="m-0">

                     <div className="icon"></div>
                    <div className="tool">
                    <h3 className='tt'>Active Tools</h3>
                    </div>

                </div>
                <div className="m-0">

                     <div className="icon"></div>
                    <div className="tool">
                    <h3 className='tt'>Active Tools</h3>
                    </div>
                </div>
                  
            </div>
            
            
            <h3>Available Equipment Result</h3>
            <div className="eq">
                {ptask.map((el,index)=>{
                    return <div className="e-contain" id={index}>

                        <h1>{el.equipment}- <span>{el.brand}</span></h1>
                        <p>Name : {el.name}</p>
                        <p>Mobile : {el.mobile}</p>
                        <p> location : {el.location}</p>
                        <p>capicity : 5 acreDay</p>
                        <p>Rent <span>{el.charges}</span></p>
                        <div className="available">Available</div>
                        <button onClick={()=>{
                             setselectdData(el)
                            setdetails(true)
                           
                        }}>view details</button>
                    </div>
                })}

                {selectdData && selectdetails
                (
                <Matchdetails data={selectdData}/>
            )}

                

            </div>
    

        </div>
    )
}

export default Matching