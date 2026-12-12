
import './rightregister.css'
import React from 'react'
import { useState } from 'react'
import axios from 'axios'

function Rightregister(){

  const [user, setuser] = useState({
    name:" ",
    mobile:"",
    email:"",
    password:"",
    
  })
  const [role,setrole]=useState("farmer")

function inputprocess(e){

  setuser({
    ...user,
    [e.target.name]:e.target.value
  })
  
  
}
function RegisterUser(e){
  console.log(e)

  e.preventDefault();

  let users = JSON.parse(localStorage.getItem("user")) || [];
  

  if (!Array.isArray(users)) {
    users = []; // agar object ya null mila to reset karke array banao
  }

  if(user.password === "" || user.mobile === "" || user.name === ""){

    alert("please enter a all field ")
    return
  }
  else {
     
     if(role === "farmer"){
     

        users.push(user);
        localStorage.setItem("user",JSON.stringify(users))

      alert("Registration successful!");
     }
     else if(role === "provider"){
         
      let providers = JSON.parse(
        localStorage.getItem("provider")) || [];

        providers.push(user)
        localStorage.setItem("providers",JSON.stringify(providers))
        
         alert("Registration successful!");

     }
     else if(role === "admin"){
       
       let admin = JSON.parse(
        localStorage.getItem("admin")) || [];

        admin.push(user)

        localStorage.setItem("admin",JSON.stringify(admin))

         alert("Registration successful!");
     }
 
   
    
      

     
   
  }
  const storedata =  async ()=>{
               
       const postdata = await axios({

         url :'https://6ae0b75dbe3bc8fead97ccf8.mockapi.io/users',
         method:'post',
         data:user,
       

         
     })

      

     }
  
  console.log(users);
  

  setuser({
    
    name:" ",
    mobile:"",
    email:"",
    Password:"",
   
  })
}
    return (
        <div className="rightregister">

         

              <div className="m1">
                  
                 <h3>Register</h3>
                 <p>Create your account to get started</p>
               
              
                 
              <form onSubmit={RegisterUser}>

               <div className="lg1">
                        <button className='far' style={{color :  "white"}} onClick={()=>setrole("farmer")} type='button'>Farmer</button>
                        <button  type = "button"onClick={()=>setrole("provider")}>Provider</button>
                        <button onClick={()=>setrole("admin") } type ='button'>admin</button>
                    </div>

              <div className="m2">
                <h3>full name</h3>
                <input type="text" placeholder=" Enter full Name" name='name' onChange={inputprocess}  />
              </div>

              <div className="m3">
                 <h3>Mobile Number</h3>
                <input type="number" placeholder=" Enter Mobile number" name='mobile' onChange={inputprocess} value={user.mobile}/>
              </div>

              <div className="m4">
                <h3>Email</h3>
                <input type="email" placeholder="enter email address" name='email'  onChange={inputprocess} value={user.email}/>
              </div>

              <div className="m5">
                <h3>password</h3>
                <input type="password" placeholder=" enter a password" name='password' onChange={inputprocess} value={user.password} />
              </div>
 <button onClick={()=>{
       storedata()
 }}>store</button>
              <div className="m6">
                <button type='submit'>Register</button>
             
                
                <p>Aleready have an account ? <span>Login</span></p>
              </div>

             <div/>
              </form>
              </div>
        </div>
       
    )
    }

export default Rightregister