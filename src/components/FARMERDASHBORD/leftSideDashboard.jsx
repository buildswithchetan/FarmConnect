import './leftsideDashboard.css'
import Task from './Create task/Task'
import { useState } from 'react'
import  farmer from '../../assets/farmer3.jpg'
import farm from '../../assets/farmer.jpg'



function LeftsideDashboard(props){
    console.log(props)

    

    

    return(
        <div className="left-dashboard">

               <div className="Dashboard">

                <div className="f-left">


                    <div className="f-1">

                        <h3>FarmConnect</h3>
                    </div>

                    <div className="f-name">

                        <div className="f-photo">
                            <img src={farmer} alt="" />
                        </div>

                        <div className="name">
                            <h4>Welcome </h4>
                            <h3>{props.data.user.name}</h3>


                        </div>
                    </div>

                    <div className="fl-option">

                        <button className="dd" onClick={props.onDashbord}>Dashboard</button>
                        <button onClick={props.onTask}>Create task</button>
                        <button onClick={props.onMatching}>Find Equipment</button>
                        <button onClick={props.onLogout}>Logout</button>

                        
                    <div className="f-right">
                    <img src={farm} alt="" />
                </div>


                    </div>

                </div>
                
            </div>
        </div>

       
    )
}

export default LeftsideDashboard