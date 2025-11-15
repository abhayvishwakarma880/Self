import React from "react";
import { Route, Routes } from "react-router-dom";
import Routing from "./Routing";
import User from "./User";
import About from "./About";
import UserDetails from "./UserDetails";

const MainRouting = () => {
  return (
    <Routes>
      <Route path="/" element={<Routing />} />
      <Route path="/user" element={<User />}>
        <Route path="/user/:name" element={<UserDetails />} />
      </Route>
      <Route path="/about" element={<About />} />
    </Routes>
  );
};

export default MainRouting;
