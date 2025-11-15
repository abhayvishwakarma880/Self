import React from "react";
import { NavLink } from "react-router-dom";
import Dropdown from "./Dropdown";

function HorizontalCards({ data }) {
  // console.log(data);


  return (
      
      <div className="w-full flex  overflow-x-auto p-5 -mt-3 ">
        {data.map((d, i) => {
          return (
            <div key={i} className="min-w-[20%]  mr-5 ">
              <img className="w-full h-[55%] object-cover " src={d?.Poster} alt="" />
              <div className="p-3">
                <h1 className="text-white text-xl font-bold pt-5">
                {d?.Title || "No Title"}
              </h1>
              <p className="w-[70%] text-white ">
                <i className="ri-multi-image-line text-yellow-500"></i>
                <span className="ml-2">{d?.Type.toUpperCase()}</span>
              </p>
              <p className="w-[70%] text-white ">
                <i className="ri-megaphone-fill text-yellow-500"></i>
                <span className="ml-2">{d?.Year.slice(0, 4)}</span>
                <br /> <NavLink className="text-blue-400">more...</NavLink>
              </p>
              </div>
            </div>
          );
        })}
      </div>
  );
}

export default HorizontalCards;
