import React from 'react'
import { NavLink } from 'react-router-dom';

function Header({ data }) {
  // console.log(data);  
  
  return (
    <>
      <div
        style={{
          backgroundImage: data?.Poster
            ? `linear-gradient(rgba(0,0,0,0.2),rgba(0,0,0,0.5),rgba(0,0,0,0.8)),url(${data.Poster})`
            : `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.8))`,backgroundPosition: 'center',backgroundSize:"cover"
        }}
        className="w-full h-[50vh] bg-cover bg-center flex flex-col justify-end items-start p-10 "
      >
        <h1 className="text-white text-3xl font-bold">{data?.Title || "No Title"}</h1>
        <p className='w-[70%] text-white '><i className="ri-multi-image-line text-yellow-500"></i><span className='ml-2'>{data?.Type.toUpperCase()}</span></p>
        <p className='w-[70%] text-white '><i className="ri-megaphone-fill text-yellow-500"></i><span className='ml-2'>{data?.Year.slice(0,4)}</span><br /> <NavLink className="text-blue-400" >more...</NavLink> </p>
        <NavLink className="p-3 rounded text-white font-semibold mt-2 bg-[#6556CD] " >Watch Trailer</NavLink>
      </div>
    </>
  );
}

export default Header;
