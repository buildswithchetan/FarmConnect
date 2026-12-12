import './leftsideProvider.css'


function LeftsideProvider(props){

console.log(props)


    return(
       

          
             

               <div className="Dashboard-provider">

                <div className="f-left">


                    <div className="f-1">

                        <h3>FarmConnect</h3>
                    </div>

                    <div className="f-name">

                        <div className="f-photo"></div>

                        <div className="name">
                            <h4>Welcome </h4>
                            <h3>chetan</h3>


                        </div>
                    </div>

                    <div className="f-option">

                        <button className="dd" onClick={props.onDashbord}>Dashboard</button>
                        <button  onClick={props.oncreate}>Add Equipment</button>
                        <button >Avalibility</button>
                        <button>Booking Request</button>
                        <button onClick={props.onLogout}>Logout</button>

                    </div>

                </div>
                <div className="f-right"></div>
            </div>
        

       
      
    )
}

export default LeftsideProvider