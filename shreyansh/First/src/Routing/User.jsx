import React from "react";
import { Link, Outlet } from "react-router-dom";

const User = () => {
  return (
    <div className="w-1/2 m-auto mt-10">
      <h1 className="text-5xl mb-2 text-red-600 ">User</h1>

      <div className="flex w-1/2 flex-col mt-5">
        <Link className="p-1 bg-red-200 text-xl mb-1 hover:bg-red-300 rounded " to="/user/abhay">Abhay</Link>
        <Link className="p-1 bg-red-200 text-xl mb-1 hover:bg-red-300 rounded " to="/user/ajay">Ajay</Link>
        <Link className="p-1 bg-red-200 text-xl mb-1 hover:bg-red-300 rounded " to="/user/ankit">Ankit</Link>
        <Link className="p-1 bg-red-200 text-xl mb-1 hover:bg-red-300 rounded " to="/user/nikhil">Nikhil</Link>
        <Link className="p-1 bg-red-200 text-xl mb-1 hover:bg-red-300 rounded " to="/user/adarsh">Adarsh</Link>
      </div>
      <button className="p-3 bg-blue-200 rounded text-white mb-1">
        Explore More
      </button> <hr />
      <Outlet />
    </div>
  );
};

export default User;
