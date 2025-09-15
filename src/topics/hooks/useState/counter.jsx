import React, {useState} from 'react'

function Counter() {
    let [value, setValue]= useState(0);
    function Increment() {
        if (value >= 10) {
            setValue(value + 10)
            
        }
        else {
            setValue(value+ 1 );

        }
        
    }
    function Decrement() {
        if (value === 0) {
            setValue(0)
            alert("You've reached the minimum limit, So you can't Decrement further ");
            
        }
        else{

            setValue(value - 1 );
        }
        
    }
    function reset() {
        setValue(0);
        
    }
  return (
    <div>
      <h1 className='text-3xl text-center font-semibold'>Counter</h1>
      <h1 className='text-center font-bold text-3xl'>
        {value}
      </h1>
      <div className="btns flex justify-center gap-3 text-2xl mt-4 cursor-pointer">
        <button className='bg-green-500 py-1 px-4 rounded-2xl text-white' onClick={Increment}>Increment</button>
        <button className='bg-red-500 py-1 px-4 rounded-2xl text-white' onClick={reset}>Reset</button>
        <button className='bg-yellow-500 py-1 px-4 rounded-2xl text-white' onClick={Decrement}> Decrement</button>
      </div>
    </div>
  )
}

export default Counter;

