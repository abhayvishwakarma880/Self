import React, { useState } from 'react'

const UseState = () => {
  const [ score, setScore ] = useState(100);
  const handleChange = () =>{
    setScore(score*2);
  }
  return (
    <div className='w-full h-screen flex  justify-center items-center'>
      <h1 className='text-3xl font-bold'>{score}</h1>
      <button className='mt-5 px-2 py-2 bg-blue-500 text-white text-xs rounded hover:bg-blue-700 cursor:pointer' onClick={handleChange}>Change</button>
    </div>
  )
}

export default UseState
