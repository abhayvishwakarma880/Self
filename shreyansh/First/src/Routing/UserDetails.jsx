import React from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import User from "./User";

function UserDetails() {
  // const d = useParams()
  // console.log(d)

  const { name } = useParams();
  const navigate = useNavigate();
  const goBackHandler = () => {
    // navigate("/user"); // ye redirect krta hai kisi page pr
    navigate(-1); // 1 route back jane ke liye
  };
  return (
    <>
      <div className="w-1/2 m-auto mt-10">
        <h1 className="text-5xl mb-2 text-red-300">User Details</h1>
        <h1 className="text-3xl">Hellow {name}</h1>
        <button
          onClick={goBackHandler}
          className="mt-5 px-3 py-2 bg-red-200 rounded text-white"
        >
          Go Back
        </button>
      </div>
    </>
  );
}

export default UserDetails;

// useParams : isme ek object milta hai jaise ki jo url me path me url ke bad (:name) dete hai is name me chile path ka url name milta hai
