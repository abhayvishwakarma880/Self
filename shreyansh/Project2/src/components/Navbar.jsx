import React from "react";
import Button from "./Button";

function Navbar() {
  return (
    <div className="max-w-4xl mx-auto py-6 flex items-center justify-between border-b border-zinc-700">
      <div className="nleft flex items-center">
        <img
          src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
          alt=""
        />
        <div className="links flex gap-14 ml-20">
          {["Home", "Work", "Culture", "", "News"].map((elem, index) => (
            <a
              href="#"
              className="font-regular text-sm flex items-center gap-1"
            >
              {" "}
              {elem.length === 0 ? (
                <span className="w-0.5 h-7 bg-zinc-800"></span>
              ) : (
                ""
              )}{" "}
              {index === 1 && (
                <span
                  style={{ boxShadow: "0 0 0.45em #00FF19" }}
                  className="inline-block w-2 h-2 bg-green-500 rounded-full"
                ></span>
              )}
              {elem}
            </a>
          ))}
        </div>
      </div>
      <Button />
    </div>
  );
}

export default Navbar;
