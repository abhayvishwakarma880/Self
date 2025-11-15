// Form handling using react hook form
// cmd -> npm install react-hook-form

import React from 'react'
import { useForm } from 'react-hook-form'


const Form4 = () => {
  const {register, handleSubmit} = useForm()
  return (
    <div>
      <form action="" onSubmit={handleSubmit((data)=>console.log(data))}>
        <input {...register('name')} type="text" placeholder='Name' />
        <input {...register('email')} type="text" placeholder='Name' />
        <input type="submit" />
      </form>
    </div>
  )
}

export default Form4

// useForm ko jis variable me store krte hai wo hmko 3 cheeze deta hai ( onBlur, onChange, ref )