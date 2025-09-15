import React from 'react';
import { wholebooksdata } from './wholebooksdata';
import Navbar from './navbar';
import { Book } from './book';



function books() {
    return (
        
        <div>
            

            < Navbar   />
            
        

          <h1 className='text-4xl text-center font-semibold my-7' >Amazon Book Store</h1>
      <div className='flex justify-around flex-wrap '>

      {wholebooksdata.map ((meribooks) => {
          return <Book {...meribooks}
          />
          
        })}
        </div>
        </div>
    
  );
}

export default books;
