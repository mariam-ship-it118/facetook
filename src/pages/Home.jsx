import React, { Component } from 'react';
import Btn from '../components/Btn';
import Hicon from '../component-2/Hicon';
import Watch from '../component-3/Watch';


const Home = () => {
    return ( 
        <>
       
        
     <Hicon />

        <Btn title='confirm' />
    <div className='mt'>
   
         <Watch see='Watch' />
          <Watch see='Watch' />
           <Watch see='Watch' />
            <Watch see='Watch' />
   
    </div>
         
        </>
     );
}
 
export default Home;