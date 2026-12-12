import Header from "../HEADER/header"
import Leftside from "../loginpage/leftside-login"
import Rightregister from "./rightregister"
import './register.css'

function Register({setActive}){

    return (
        <div className="register">
             
             <Header setActive={setActive}/>
             <div className="register-divided">
                <Leftside/>
                <Rightregister/>
             </div>

        </div>
    )
}
export default Register