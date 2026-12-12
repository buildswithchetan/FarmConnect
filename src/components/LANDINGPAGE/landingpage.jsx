import React from "react";
import Tractorimage from '../../assets/tractor.jpg'
import './landingpage.css'
import Header from "../HEADER/header";

function LandingPage({setActive}){
 

    return(
        <>
        <Header setActive={setActive}/>
        <div className="landingpage">

        
        <div className="center">
            <img src={Tractorimage} alt="framer"  className="image"/>


               <div className="bb">

            <div className="image-text">
            <h2>Farm Task Planner & <br />
            <span>Local Resource Matching </span>System
            </h2>

            <p>connect with local equipment and servuce providers for your farming needs . save time . reduce cost , ang grow better.
                
            </p>

            <button>find Equipment</button>
        </div>
        </div>
        </div>

        <div className="bottom">

            <div className="f1">
            <div className="find-equipment">
                <div className="f-gola">

                </div>
                <div className="f-text">
                    <h4>find equipment</h4>
                    <p>search for tractor, harvestor, and more</p>
                </div>
            </div>
            <div className="Easy-booking">
                 
                   <div className="f-gola">

                </div>
                <div className="f-text">
                    <h4>find equipment</h4>
                    <p>search for tractor, harvestor, and more</p>
                </div>

            </div>

            <div className="grow-together">
                  <div className="f-gola">

                </div>
                <div className="f-text">
                    <h4>find equipment</h4>
                    <p>search for tractor, harvestor, and more</p>
                </div>
            </div>

            <div className="local-providers">

                  <div className="f-gola">

                </div>
                <div className="f-text">
                    <h4>find equipment</h4>
                    <p>search for tractor, harvestor, and more</p>
                </div>
            </div>
            </div>

            <div className="f2">
                <div className="why-choose">
                    <h6>WHY CHOOSE US</h6>
                    <h5>Making Agriculture <span>Smarter</span></h5>
                    <p>We bridge the gap between farmer and service providers, making it eaiser 
                        to access the right equipment , at the right time , at the right place.
                    </p>
                </div>
            </div>

            <div className="f3">

                <div className="farmer">

                    <h3>1000+</h3>
                    <p>farmers</p>
                </div>

                <div className="service">

                    <h3>500+</h3>
                    <p>service providers</p>
                </div>

                <div className="equpment-list">
                    <h3>2000+</h3>
                    <p>Equipment list</p>
                </div>

                <div className="Rate">
                    <h3>95%</h3>
                    <p>Satisfication Rate</p>
                </div>
            </div>

        </div>
        <div className="bottom-2">

            <div className="logo">
                <h3>FarmConnect</h3>
                <p>local equipment  . Better farming</p>
            </div>

            <div className="nav">
                <a href="">Home</a>
                <a href="">About</a>
                <a href="">Feactures</a>
                <a href="">Contact</a>
            </div>

            <div className="permision">
                <p>@2026 FarmConnect. All rights reserved</p>
            </div>
        </div>
        </div>
       </>
    )
}

export default LandingPage