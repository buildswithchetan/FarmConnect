
import React, { useState } from "react";

import LandingPage from "./components/LANDINGPAGE/landingpage";
import Login from "./components/loginpage/login";
import Register from "./components/REGISTERPAGE/registerpage";
import Mainlanding from "./components/LANDINGPAGE/mainLanding";
import Header from "./components/HEADER/header";
import FarmerDashbord from "./components/FARMERDASHBORD/fdashbord";
import { Route, Routes } from "react-router-dom";
import ProviderDashbord from "./components/provider/providerDashbord/providerDashbord";

function App(){

const [isActive,setActive]=useState("landing")

 if(isActive==="landing"){
   return <LandingPage setActive={setActive}/>
 }

  if(isActive==="login"){
   return <Login setActive={setActive}/>
 }

  if(isActive==="register"){
   return < Register setActive={setActive}/>
 }
 if(isActive === "provider-dashbord"){

  return <ProviderDashbord setActive={setActive}/>
  
 }



return null
}

export default App


