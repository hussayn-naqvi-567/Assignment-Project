import React, { useState } from 'react'

function Usestatecomponent() {
const [text, setText]= useState("Admin");
function changeText() {
    if (text === "Admin") {
        
        setText("Users");
    }
    else {
        setText("Admin")
    }
    
}
  return (
    <div className='text-center'>
      <h1 className='text-3xl text-center font-semibold'>UsestateComponent</h1>
      <h1 className='text-4xl text-center mt-4' > {text}</h1>
      <button className='text-3xl bg-indigo-950 text-white py-1 px-5 mt-4 rounded-2xl' onClick={changeText}>Click</button>
    </div>
  )
}

export default Usestatecomponent
