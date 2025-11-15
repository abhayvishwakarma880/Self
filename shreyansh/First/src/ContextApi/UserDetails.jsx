import React, { useContext } from 'react'
import { UserContext } from './context/Context'
import { useNavigate, useParams } from 'react-router-dom';

function UserDetails() {
  const {id} =  useParams()
  const {users} = useContext(UserContext)
  const navigate =  useNavigate()
  
  return (
    <div>
      <h1 className='text-red-500 text-4xl font-bold'>{users[id].username}</h1>
      <h1 className='text-red-500 text-2xl font-bold'>{users[id].city}</h1>
      <button className='bg-red-100 p-2 mt-5 rounded ' onClick={()=> navigate(-1)}>Go back</button>
    </div>
  )
}

export default UserDetails
