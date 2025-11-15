import React, { useState } from "react";

function Dropdown({title, option, func}) {
  // const [h, seth] = useState("")
  // console.log(h);
  // console.log(func);
  
  
  return (
    <div className="select">
      <select defaultValue="0" onChange={func} name="format" id="format">
        <option value="0" disabled>
          {title}
        </option>
        {option.map((o,i)=>(
          <option value={o} key={i} >
          {o.toUpperCase()}
        </option>
        ))}
      </select>
    </div>
  );
}

export default Dropdown;
