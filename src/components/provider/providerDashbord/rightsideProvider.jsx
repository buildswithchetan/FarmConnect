
import './rightsideProvider.css'

function Rightsideprovider(){

const ptask = JSON.parse(localStorage.getItem("pTask")) || []

    return(
        <div className="rightside">
          <div className="top">
            <h2>Provider Dashbord</h2>

            <h4>Find Opportunities Around you</h4>
            <p>Explore farmer requirement , manage your equipment , and connect with farmers who need your services . Every connectios is step towards better farming</p>
              </div>
            <div className="box">
                <div className="b-1">

                    <div className="icon"></div>
                    <div className="tool">
                    <h4 className='tt'>My Equipment</h4>
                    <h2>{ptask.length}</h2>
                    </div>

                </div>
                <div className="b-1">

                    <div className="icon"></div>
                    <div className="tool">
                    <h4 className='tt'>pending Request</h4>
                    <h2>2</h2>

                    </div>

                </div>

                <div className="b-1">

                    <div className="icon"></div>
                    <div className="tool">
                    <h4 className='tt'>conformed booking</h4>
                    <h2>2</h2>

                    </div>

                </div>

                <div className="b-1">

                    <div className="icon"></div>
                    <div className="tool">
                    <h4 className='tt'>total earning</h4>
                    <h2>2</h2>
                    </div>

                </div>
            </div>

            <h4>provider equipment list </h4>
            {ptask.length > 0 ?

            <table>
                <tr>
                    <th>Equipment</th>
                    <th>Brand</th>
                    <th>Charges</th>
                    <th>Availability</th>
                    <th>Date</th>
                </tr>

                {ptask.map((e)=>{
                    return(
                     <>
                     <tr>
                        <td>{e.equipment}</td>
                        <td>{e.brand}</td>
                        <td>{e.charges}</td>
                        <td>{e.availabilty}</td>
                        <td>{e.date}</td>
                     </tr>
                        
                        </>
                    )
                })}
            </table>
            
            
        
        :
        <h4>kuch nahi hai abhi</h4>
        
        }
        </div>
    )
}

export default Rightsideprovider