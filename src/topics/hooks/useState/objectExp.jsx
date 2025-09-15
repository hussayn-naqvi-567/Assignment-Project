import React, { useState } from 'react'

function ObjectExp() {
    const [user, setuser]=useState({
        myname : "Admin",
        age : 45,
        message :" Hey user"
    })
    function changeText() {
        setuser  ({...user, message: user.message === "Hey user" ? "bye Admin" : "Hey user"});
        
             
    }
  return (
    <div className='text-center font-semibold text-2xl'>
        <h1>Hello UseState</h1>
        <h1>{user.myname}</h1>
        <h1>{user.age}</h1>
        <h1>{user.message}</h1>
        <button className='bg-amber-500 py-1 px-2 mt-3 rounded text-white' onClick={changeText}>
            Change Text</button>
    </div>
  )
}

export default ObjectExp;
