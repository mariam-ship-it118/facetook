import React, { Component } from 'react';
import WatchCss from './Watch.css';
import Dor from '../assets/watch.png';



const Watch = (props) => {
    return ( 

 <div className='disa'>
    <img src={Dor} alt="" className='wtch' />
    <p>{props.see}</p>
 </div>


     );
}
 
export default Watch;