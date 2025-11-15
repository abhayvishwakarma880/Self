import React, { useState } from "react";

const UseState2 = () => {
  const [val, setVal] = useState({ name: "Abhay", isBanned: false });
  return (
    <div className="p-5">
      <h1>name : {val.name} </h1>
      <h2>
        isBanned : {val.isBanned.toString()} <br />
      </h2>
      <button
        onClick={() => setVal({ ...val, isBanned: !val.isBanned })}
        className={`px-3 py-3 ${
          val.isBanned ? "bg-blue-400" : "bg-red-400"
        } rounded text-xs text-white`}
      >
        Change
      </button>
    </div>
  );
};

export default UseState2;
