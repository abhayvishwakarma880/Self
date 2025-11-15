import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function Nav() {
  
  return (
   
      <nav className='mt-10 flex justify-center gap-10'>
        {/* set active class using style 
        <NavLink style={(e) => { return {color: e.isActive ? "tomato" : ""}}} to="/">Home</NavLink>
        <NavLink style={(e) => { return {color: e.isActive ? "tomato" : ""}}} to="/User">User</NavLink>
        <NavLink style={(e) => { return {color: e.isActive ? "tomato" : ""}}} to="/About">About</NavLink> */}

        {/* set active class using class */}
        <NavLink className={(e)=>{ return [
          e.isActive ? "text-red-400" : "",
          e.isActive ? "font-bold" : ""
        ].join(" ")}} to="/">Home</NavLink>
        <NavLink className={(e)=>{ return [
          e.isActive ? "text-red-400" : "",
          e.isActive ? "font-bold" : ""
        ].join(" ")}} to="/user">User</NavLink>
        <NavLink className={(e)=>{ return [
          e.isActive ? "text-red-400" : "",
          e.isActive ? "font-bold" : ""
        ].join(" ")}} to="/about">About</NavLink>
      </nav>
   
  )
}

export default Nav

// NavLink ke styke ke ander ek function milta hai jise callback kahte hai is callback ke ander 3 properties milti hai ( isActive, isPending ) -> style={(e) => { return {color: e.isActive ? "tomato" : ""}}} is tarah hm css ki koi bhi properties lga skte hai 
// is function ka use hm class me bhi kr skte hai