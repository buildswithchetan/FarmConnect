import './leftside.css'
import Rea from '../../assets/react.svg'
import farmer from '../../assets/farmer3.jpg'

function Leftside (){

    return(
        <div className="leftside">

           <div className="left">
                    <div className="l1">
                     <h2>FarmConnect </h2>
                     <p>Smart Farming Better Tomorrow</p>
                     </div>
                     <div className="l2">
                          <img src={farmer} alt="" />
                     </div>
                     <div className="l3">
                        <h3>Your Farming Needs our properity</h3>
                     </div>
                </div>
        </div>
    )
}

export default Leftside