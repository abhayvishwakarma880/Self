import React from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import Users from './components/Users'
import Products from './components/Products'

function App() {
  return (
    <div className='w-screen h-screen'>
      <nav className='py-5 flex justify-center gap-10 shadow'>
        <NavLink className={`hover:text-orange-300`} to="/">Home</NavLink>
        <NavLink to="/users" >Users</NavLink>
        <NavLink to="/products" >Product</NavLink>
      </nav>
      {/* <hr /> */}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/users' element={<Users />} />
        <Route path='/products' element={<Products />} />
      </Routes>
    </div>
  )
}

export default App
