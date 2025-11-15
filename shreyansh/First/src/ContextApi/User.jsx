import React, { useContext } from 'react'
import UserDetails from './UserDetails'
import { Link } from 'react-router-dom'
import { UserContext } from './context/Context';

function User() {
  const {users, setUsers} = useContext(UserContext);
  
  return (
    <div className='w-1/2 mx-auto'>
      <h1 className='text-4xl'>User list</h1>
      <div className='flex flex-col w-1/2  mt-10 '>
        {users.map((u,)=> (
          <Link key={u.id} to={`/user/${u.id}`} className='mt-3 bg-red-100 p-3'>{u.username}</Link>
        ))}
      </div>
      
    </div>
  )
}

export default User
