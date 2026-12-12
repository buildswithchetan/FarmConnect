import './leftsideDashboard.css'
import Task from './Create task/Task'
import { useState } from 'react'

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

                        <div className="f-photo"></div>

                        <div className="name">
                            <h4>Welcome </h4>
                            <h3>{props.data.user.name}</h3>


                        </div>
                    </div>

                    <div className="f-option">

                        <button className="dd" onClick={props.onDashbord}>Dashboard</button>
                        <button onClick={props.onTask}>Create task</button>
                        <button onClick={props.onMatching}>Find Equipment</button>
                        <button>Logout</button>

                    </div>

                </div>
                <div className="f-right"></div>
            </div>
        </div>

       
    )
}

export default LeftsideDashboard