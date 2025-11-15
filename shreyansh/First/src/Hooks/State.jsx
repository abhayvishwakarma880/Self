import React, { useState } from "react";

const State = () => {
  const [val, setVal] = useState([1, 2, 3, 4, 5, 6]);
  return (
    <div className="p-5">
      {val.map((a) => (
        <h1>{a}</h1>
      ))}
      <button
        onClick={() =>
          setVal(() => {
            return val.filter((a, index) => index != val.length  - 1);
          })
        }
        className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
      >
        Click
      </button>
    </div>
  );
};

export default State;
