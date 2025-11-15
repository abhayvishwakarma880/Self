import { NavLink } from 'react-router-dom'
import { Mytheme } from '../App'
import { useContext } from 'react';

function Routess() {
  const {theme, settheme} = useContext(Mytheme)
  
  return (
    <div>
      <nav className={`p-5 ${theme?'bg-black shadow-white ':'bg-white '} duration-200 shadow  flex justify-center items-center gap-5`}>
        <NavLink className={`${theme?'text-white':'text-black'} hover:text-orange-600 font-semibold duration-200`} style={(e)=>{return {color:e.isActive?'oklch(64.6% 0.222 41.116)':''}}} to="/">Home</NavLink>
        <NavLink className={`${theme?'text-white':'text-black'} hover:text-orange-600 font-semibold duration-200`} style={(e)=>{return {color:e.isActive?'oklch(64.6% 0.222 41.116)':''}}} to="/todo">Todo App</NavLink>
        <NavLink className={`${theme?'text-white':'text-black'} hover:text-orange-600 font-semibold duration-200`} style={(e)=>{return {color:e.isActive?'oklch(64.6% 0.222 41.116)':''}}} to="/message">Conditional message</NavLink>
        <NavLink className={`${theme?'text-white':'text-black'} hover:text-orange-600 font-semibold duration-200`} style={(e)=>{return {color:e.isActive?'oklch(64.6% 0.222 41.116)':''}}} to="/timer">Timer</NavLink>
        <NavLink className={`${theme?'text-white':'text-black'} hover:text-orange-600 font-semibold duration-200`} style={(e)=>{return {color:e.isActive?'oklch(64.6% 0.222 41.116)':''}}} to="/reff">useRef</NavLink>
        <NavLink className={`${theme?'text-white':'text-black'} hover:text-orange-600 font-semibold duration-200`} style={(e)=>{return {color:e.isActive?'oklch(64.6% 0.222 41.116)':''}}} to="/context">ContextAPI</NavLink>
      </nav>
    </div>
  )
}

export default Routess
