// Form Handling using useRef
import React, { useRef } from 'react'

const Form2 = () => {
  const name = useRef(null);
  const age = useRef(null);
  const email = useRef(null);
  const handleSubmit= (details) => {
    details.preventDefault();
    console.log(name.current.value, age.current.value, email.current.value)
  }
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input ref={name} type="text" placeholder='Name' /> <br /><br />
        <input ref={age} type="text" placeholder='Age' /> <br /><br />
        <input ref={email} type="text" placeholder='email' /> <br /><br />
        <input type="submit" />
      </form>
    </div>
  )
}

export default Form2
