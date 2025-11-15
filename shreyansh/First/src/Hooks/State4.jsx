import React, { useState } from "react";

const State4 = () => {
  const [val, setVal] = useState([
    { name: "Abhay", age: 21 },
    { name: "Ajay", age: 23 },
    { name: "Ankit", age: 20 },
  ]);

  return (
    <div className="p-5">
      {val.map((a, index) => (
        <div key={index}>
          <h1>{a.name}</h1>
          <h1>{a.age}</h1>
          <br />
        </div>
      ))}

      <button
        onClick={() =>
          setVal(() =>
            val.map((item) =>
              item.name === "Ajay" ? { ...item, age: 25 } : item
            )
          )
        }
        className="px-2 py-1 bg-blue-500 text-white rounded text-xs"
      >
        Click
      </button>
    </div>
  );
};

export default State4;
