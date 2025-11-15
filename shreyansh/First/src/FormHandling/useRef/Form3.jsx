// Form handling using Controlled Components
// hm jb bhi kuch bhi likhe , to useState ke through data real time pr update kr de 
// jaise hi kuch type ho set state kr do nayi value ke barabar 

import React, { useState } from 'react'

const Form3 = () => {
  const [val, setVal] = useState({name:"", email:""})
  const handleChange = (event) =>{
    // let a = event.target.value;
    // console.log(a)
    setVal({ ...val , [event.target.name]: event.target.value})
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(val)
  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input onChange={handleChange} type="text" name='name' placeholder='Name' />
        <input onChange={handleChange} type="text" name='email' placeholder='आसोगत' />
        <input type="submit" />
      </form>
    </div>
  )
}

export default Form3
