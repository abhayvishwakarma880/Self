// import { useState } from 'react'
import { Link, NavLink, Route, Routes } from "react-router-dom";
// import './App.css'
// import Routing from './Routing/Routing'
// import User from './Routing/User'
// import About from './Routing/About'
// import Nav from './Routing/nav'
// import MainRouting from './Routing/MainRouting'
// import Api from './api/Api'
// import Effect from './useEffect/Effect'
// import Show from './useEffect/Show'
// import Services from './useEffect/Services'
// import { useState } from 'react'
// import Cards from './FormHandlingExr/Cards'
// import Form from './FormHandlingExr/Form'
// import Card from './Components/Card'
// import Song from './Components/Song'
// import State from './Hooks/State'
// import State4 from './Hooks/State4'
// import Swiper from './Hooks/Swiper'
// import UseState from './Hooks/UseState'
// import UseState2 from './Hooks/UseState2'
// import Props from './Props/Props'
// import Props2 from './Props/Props2'
// import Form from './FormHandling/useRef/Form'
// import Form2 from './FormHandling/useRef/Form2'
// import Form3 from './FormHandling/useRef/Form3'
// import Form4 from './FormHandling/useRef/Form4'

import { useState } from "react";
import Home from "./ContextApi/Home";
import User from "./ContextApi/User";
import About from "./ContextApi/About";
import UserDetails from "./ContextApi/UserDetails";

function App() {
  // props start
  // const data = [
  //   {name:'Abhay', role:'developer', image:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D", friends:false},
  //   {name:'Ajay', role:'Engg', image:"https://images.unsplash.com/photo-1570158268183-d296b2892211?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBvcnRyYWl0fGVufDB8fDB8fHww", friends:false},
  //   {name:'Ankit', role:'Welder', image:"https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBvcnRyYWl0fGVufDB8fDB8fHww", friends:false},
  //   {name:'Nikhil', role:'Docter', image:"https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHBvcnRyYWl0fGVufDB8fDB8fHww", friends:false}
  // ]

  // const [realData, setRealData] = useState(data)

  // const handleFriendBtn = (cardindex) => {
  //   setRealData((prev)=>{
  //     return prev.map((item,index)=>{
  //       if(index === cardindex){
  //         return {...item, friends: !item.friends}
  //       }
  //       return item;
  //     })
  //   })
  // }
  // props end

  // form handling exercise start
  // const [users, setUsers] = useState([]);
  // const handleFormSubmitData = (data) => {
  //   setUsers([...users, data])
  // }
  // form handling exercise end

  // Context API start
  const [user, setUser] = useState([
    {
      id: 1,
      email: "john@gmail.com",
      username: "johnd",
      password: "m38rmF$",
    },
    {
      id: 2,
      email: "morrison@gmail.com",
      username: "mor_2314",
      password: "83r5^_",
    },
    {
      id: 3,
      email: "kevin@gmail.com",
      username: "kevinryan",
      password: "kev02937@",
    },
    {
      id: 4,
      email: "don@gmail.com",
      username: "donero",
      password: "ewedon",
    },
    {
      id: 5,
      email: "derek@gmail.com",
      username: "derek",
      password: "jklg*_56",
    },
    {
      id: 6,
      email: "david_r@gmail.com",
      username: "david_r",
      password: "3478*#54",
    },
  ]);
  // Context API end

  return (
    <>
      {/* <Card /> */}
      {/* <Song /> */}
      {/* <UseState /> */}
      {/* <UseState2 /> */}
      {/* <State /> */}
      {/* <State4 /> */}
      {/* <Swiper /> */}

      {/* Props start */}
      {/* <Props chacha="Know More" color="bg-blue-600" /> */}
      {/* <Props chacha="Download" color="bg-red-700" /> */}
      {/* <div className='w-full h-screen bg-zinc-300 flex gap-4 items-center justify-center'>
        {realData.map((a,index)=>(
          <Props2 key={index} index={index} handleFriendBtn={handleFriendBtn}  image={a.image} name={a.name} role={a.role} />
        ))}
      </div> */}

      {/* Props End */}

      {/* <Form /> */}
      {/* <Form2 /> */}
      {/* <Form3 /> */}
      {/* <Form4 /> */}

      {/* routing start  */}

      {/* <Nav />
      <MainRouting /> */}
      {/* routing end  */}

      {/* api start */}

      {/* <Api />
        <div className='p-5'>
          <nav className='flex justify-center gap-10'>
            <NavLink className={(e)=>{ return [ e.isActive ? "text-red-500": "" ].join(" ")}} to="/">Home</NavLink>
            <NavLink className={(e)=>{ return [ e.isActive ? "text-red-500": "" ].join(" ")}} to="/show">Show</NavLink>
            <NavLink className={(e)=>{ return [ e.isActive ? "text-red-500": "" ].join(" ")}} to="/services">Services</NavLink>
          </nav>
          <Routes>
            <Route path='/' element={<Effect />} />
            <Route path='/show' element={<Show />} />
            <Route path='/services' element={<Services />} />
          </Routes>
        </div> */}

      {/* api end */}

      {/* Form Handling Exercise start  */}

      {/* <div className='w-full h-screen bg-zinc-200 flex items-center justify-center'>
        <div className='container mx-auto'>

          
          <Cards users={users} /> 
          <Form handleFormSubmitData={handleFormSubmitData} />
        </div>
      </div> */}

      {/* Form Handling Exercise end  */}

      {/* Context API start */}
      <div>
        <nav className="py-5 flex justify-center gap-10 bg-white shadow mb-10 ">
          <NavLink
            style={(e) => {
              return { color: e.isActive ? "red" : "" };
            }}
            to="/"
          >
            Home
          </NavLink>
          <NavLink
            style={(e) => {
              return { color: e.isActive ? "red" : "" };
            }}
            to="/user"
          >
            User
          </NavLink>
          <NavLink
            style={(e) => {
              return { color: e.isActive ? "red" : "" };
            }}
            to="/about"
          >
            About
          </NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/user" element={<User />} />
            <Route path="/user/:id" element={<UserDetails />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
      {/* Context API end */}
    </>
  );
}

export default App;
