
import './rightsidedashboard.css'
import  farmer from '../../assets/farmer3.jpg'
import Matching from './matching Result/Matching'

function RightsideDashboard(props){
    console.log(props)

    let data = JSON.parse(localStorage.getItem("tasks")) || []
    console.log(data)

    let newdata = data.filter((el)=>{
        console.log(el)
       return el.name === props.data.user.name && el.mobile === props.data.user.mobile
    })
    localStorage.setItem("newdata", JSON.stringify(newdata))

    console.log(newdata)
    return(

        <div className="rightsidedashboard">
               <div className="dd">
               <img src={farmer} alt="" />
               <h3>Farmer Dashboard</h3>
                <h4>welcome to your Farming Hub </h4>
                </div>
                

            <div className="dash-name">

               
                <h5>"Smart farming starts with the Right support ".</h5>
                <p>Find the equipment you need , connect with trusted service providers , and manage your farming requirements in one place . FarmConnect makes it eaiser to find in right support for your agricultural work</p>
                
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
       
        
      <div className="img">
      
    {newdata.length > 0 ?
         
     

       
       
        
        <table>
            <tr>
               <th>crop</th>
               <th>Task</th>
               <th>Area</th>
               <th>Date</th>
            </tr>
            
        


         
            
             {newdata.map((e)=>{
  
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
        

        </div>
         
    )

}

export default RightsideDashboard