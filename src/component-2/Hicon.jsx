import React, { Component } from 'react';
import "./Hicon.css";
import homeicon from "../assets/homeicon.png";
import logo from "../assets/logo.png";




const Hicon = () => {
    return ( 
        <>
        <div className='dis'>
      <img src={logo} className='kf'/>
       
        <div className='disia'>

       
         <img src={homeicon} className='ff st'/>
          <img src={homeicon} className='ff st'/>
           <img src={homeicon} className='ff st'/>
       <img src={homeicon} className='ff st'/>
         </div>
         </div>
        </>
     );
}
 
export default Hicon;