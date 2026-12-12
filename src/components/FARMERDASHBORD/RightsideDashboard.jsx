
import './rightsidedashboard.css'

function RightsideDashboard(props){
    console.log(props)

    let data = JSON.parse(localStorage.getItem("tasks")) || []
    console.log(data)
    return(

        <div className="rightsidedashboard">

            <div className="dash-name">

                <h3>Farmer Dashboard</h3>
                <h4>{}</h4>
                
            </div>

            <div className="dash-status">
                <div className="active">
                    <div className="icon"></div>
                    <div className="tool">
                    <h3 className='tt'>Active Tools</h3>
                    <h2>2</h2>
                    </div>
                </div>

                <div className="active">
                     <div className="icon"></div>
                     <div className="tool">
                    <h3 className='booking'>Total Booking</h3>
                    <h2>5</h2>
                    </div>
                </div>

                <div className="active">
                     <div className="icon"></div>
                      <div className="tool">
                    <h3 className='conformed'>Conformed</h3>
                    <h2>3</h2>
                    </div>
                </div>

                <div className="active">

                     <div className="icon"></div>
                     <div className="tool">
                    <h3 className='pending'>Pending</h3>
                    <h2>2</h2>
                    </div>
                </div>
        </div>

        <h3>Recent Task</h3>
       
      
    {data.length > 0 ?
         
     

       
       
        
        <table>
            <tr>
               <th>crop</th>
               <th>Task</th>
               <th>Area</th>
               <th>Date</th>
            </tr>
            
        


         
            
             {data.map((e)=>{
  
                   return(
                    <>
                    <tr>
                   <td>{e.cropTypes}</td>
                   <td>{e.TaskType}</td>
                   <td>{e.area}</td>
                   <td>{e.requireDate}</td>
                   </tr>
 </>          
        
                   )
                })}
         
            
       
                
            
        </table>
          :<p>abhi data nahi hai</p>
            }
        </div>
    )
}

export default RightsideDashboard