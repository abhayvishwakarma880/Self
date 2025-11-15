// isme useEffect btaya gya hai
import React, { useEffect, useState } from 'react'

const Services = () => {
  const [first,setFirst] = useState("This is normal data");
  const [second,setSecond] = useState("This is very large data");
  useEffect(()=>{
    console.log("service component is created")

    return () => {
      console.log("service component deleted" )
    }
  })
  return (
    <div>
      <h1>{first}</h1>
      <button onClick={()=> setFirst("Normal data has been changed")} className='rounded bg-red-100 p-2 mb-10'>Change Normal data</button>
      <h1>{second}</h1>
      <button onClick={()=> setSecond("large data has been changed")} className='rounded bg-blue-100 p-2 mb-10'>Change Large data</button>
    </div>
  )
}

export default Services
