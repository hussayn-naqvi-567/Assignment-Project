import React from 'react'

function Card({id, avatar, username, email}) {
  return (
    
       <div className="users flex  text-center items-center gap-5 " >
                    <img src={avatar} alt="" className='w-30 h-30 rounded-full' />
                    <div className="user-info">
                    <h1>{username}</h1>
                    <h1>{email}</h1>
                    </div>
    </div>
    
  )
}

export default Card;
