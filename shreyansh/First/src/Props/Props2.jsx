// hamara data main app components me hoga aur hm use props ke through pass krenge cards me . hr card me add friend button hoga aur hme add friend button pr click hone pr alert dena hai 

// Make cards 

import React, { useState } from 'react'

const Props2 = ({image,name,role,handleFriendBtn,friends,index}) => {
  // const [change, setChange] = useState(false)
  
  return (
    <div className='w-52 bg-white rounded-md overflow-hidden'>
      <div className='w-full h-40 bg-sky-200'>
        <img className='w-full h-full object-center' src={image} alt="" />
      </div>
      <div className='w-full p-3'>
        <h3 className='text-xl font-semibold'>{name}</h3>
        <h5 className='text-xs'>{role}</h5>
        <button onClick={()=>handleFriendBtn(index)} className={`mt-4 px-3 py-1 text-xs text-white bg-blue-500 rounded cursor-pointer font-semibold transition-transform duration-300 ease-in-out`}>{friends === true ? "Friend" : "Add friend"}</button>
      </div>
    </div>
  )
}

export default Props2
