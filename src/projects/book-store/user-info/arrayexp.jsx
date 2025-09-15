import React, { useState } from 'react'
import { data } from './data'
import Card from './card'
function Arrayexp() {
    const[user, setuser]= useState(data)
  return (
    <div className='flex flex-col items-center mt-10 bg-amber-600 w-1/2 m-auto rounded-2xl'>
      <h2 className='text-2xl font-semibold m-4 text-blue-950'>Users</h2>
      {
        
        user.map((meryUsers)=> {
            return (
              <Card {...meryUsers} key={meryUsers.id}/>
            )
        }
        )
      }
    </div>
  )
}

export default Arrayexp
