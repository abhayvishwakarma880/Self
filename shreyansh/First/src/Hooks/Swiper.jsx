import React, { useState } from 'react'
import { FaArrowRight } from "react-icons/fa";
import { FaArrowLeft } from "react-icons/fa";

const Swiper = () => {
  const [val, setVal] = useState(false)
  return (
    <div className='w-full h-screen bg-zinc-300 flex justify-center items-center'>
      <div className='relative w-1/2 h-1/2 bg-zinc-500 rounded-md flex overflow-hidden'>
        <img src="https://images.unsplash.com/photo-1758801305948-adbc9fc7966b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyMHx8fGVufDB8fHx8fA%3D%3D" className={` ${val === false ? '-translate-x-[0%]' : '-translate-x-[100%]'} shrink-0 w-full h-full object-cover transition-transform duration-300 ease-in-out`}/>
        <img src="https://images.unsplash.com/photo-1755899850036-084006cbc1c2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8" className={` ${val === false ? '-translate-x-[0%]' : '-translate-x-[100%]'} shrink-0 w-full h-full object-cover transition-transform duration-300 ease-in-out`}/>
        <span onClick={()=>setVal(()=>!val)} className='w-17 h-10 cursor-pointer text-red-[#dadada7b] flex items-center justify-center bg-[#dadada7b]  rounded-full absolute bottom-[5%] left-1/2 -translate-x-[50%] -translate-y-[5%]'> 
        {val === false ? <FaArrowRight /> : <FaArrowLeft />}</span>
      </div>
    </div>
  )
}

export default Swiper
