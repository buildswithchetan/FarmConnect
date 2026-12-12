
import { useState } from 'react'
import './rightside.css'
import FarmerDashbord from '../FARMERDASHBORD/fdashbord'
import providerDashbord from '../provider/providerDashbord/providerDashbord'
import Login from './login'

function Rightside({setuser, setRole}){
    const [userinformation , setuserinformation] = useState([])
    const [farmer,setfarmer]=useState({})
    const [role , setrole]=useState("farmer")
    const [logindata , setlogin] = useState({
        password : "",
        mobile : "",
    })
    


    function loginprocess(e){

  setlogin({
    ...logindata,
    [e.target.name]:e.target.value
  })

}
  function lg(e){
   
    e.preventDefault()


  
if(logindata.mobile === "" || logindata.password === "" ){

    alert("please enter a information ")
    return 
}


      let found = false
      let storagekey = ""

    if(role === "farmer"){
        storagekey = "user"
    }
    else if(role === "provider"){
        storagekey = "providers"
    }
    else if(role === "admin"){
        storagekey = "admin"
    }

    console.log(role)
    console.log(storagekey)
    console.log(localStorage.getItem(storagekey))
    console.log(logindata.mobile)
    console.log(logindata.password)

    let saveduser
    try{

    
     saveduser = JSON.parse(localStorage.getItem(storagekey)) || []
    }catch{
        alert("registration data format is incorrect")
        return
    }

    const users = Array.isArray(saveduser)
    ?saveduser
    :saveduser
    ?[saveduser]
    :[]

    for(let data of users){

        if(
            String(data.mobile)===logindata.mobile &&
            data.password === logindata.password
        ){

           found = true

            localStorage.setItem("loggedinuser",JSON.stringify(data))
            localStorage.setItem("loggedinuser",JSON.stringify({...data , role}))
            setfarmer(data)
            setRole(role)

             alert("login successfull")
             

            
            if(setRole){
                setRole(role)
            }

            break
        }
    }
    if(!found){
        alert("invalid mobile or password")
    }





        
}

/*

{Object.keys(farmer).length>0    ?(
                    
                    <Login user ={farmer}/>

                ) : (

  
 
}



  if(logindata.mobile === "" && logindata.password  === ""){
       alert("please enter a information")
       return
  } 
  else{
   
      let found = false
      let storagekey = ""

    if(role === "farmer"){
          
        const saveduser = JSON.parse(
            localStorage.getItem("user")) 


          
           for(let data of saveduser){
            console.log(data)

         if(data.mobile ===logindata.mobile && data.password === logindata.password){

            alert("login successful")
            found = true
            localStorage.setItem("loggedinuser",JSON.stringify(data))
            setfarmer(data)
            
            break;
         }
    }
}
    else if(role === "provider"){

        const providesave = JSON.parse(
            localStorage.getItem("providers")) 


           
           for(let data of providesave){
            console.log(data)

         if(data.mobile ===logindata.mobile && data.password === logindata.password){

            alert("login successful")
            found = true
            localStorage.setItem("loggedinprovider",JSON.stringify(data))
            setFarmer(data)

            break
            
         }
    }

    }
    else if(role === "admin"){

        const saveduser = JSON.parse(
            localStorage.getItem("admin")) 


           for(let data of saveduser){
            console.log(data)

         if(data.mobile ===logindata.mobile && data.password === logindata.password){

            alert("login successful")
            found = true
            localStorage.setItem("loggedinadmin",JSON.stringify(data))
            setFarmer(data)
            
            break;
         }
    }
    }

 
        

  
  
  
  if(!found){

    
    alert("Invalid email or password")
    
  }
  

  }

  
  
  }

    
  */

    return (
        <div className="rightside">

              <div className="r1">

                        <h3>Login</h3>
                        <p>Welcome back! please login to you Account</p>
                    </div>

                  
                    

                    <form onSubmit={lg}>
                <div className="r2">
                    <h3>Email / Mobile number</h3>
                    <input type=" tel" placeholder="enter your email or mobile number" name='mobile' value={logindata.mobile} onChange={loginprocess}/>
                </div>
                <div className="r3">
                    <h3>
                        password
                    </h3>
                    <input type="password" placeholder="enter a password" name='password' value={logindata.password} onChange={loginprocess}/>
                </div>

                <div className="r4" >
                    <h6>Remember me</h6>
                    <h5>forgot password</h5>
                </div>

                 <div className="lg1">
                        <button className='far' style={{color :  "white"}} onClick={()=>setrole("farmer")} type='button'>Farmer</button>
                        <button onClick={()=>setrole("provider") } type = 'button'>Provider</button>
                        <button onClick={()=>setrole("admin")} type='button'>admin</button>
                    </div>


                <div className="r5">
                    <button type='submit' onClick={(e)=>{
                        lg(e)
                    }}>Login</button>
                </div>
                </form>
                
                <div className="r6">
                    <h6>Don't have an account ? <span>register</span></h6>
                    
                </div>
               
                
               
             
        </div>
    )      
    
}

export default Rightside