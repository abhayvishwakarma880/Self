import React from "react";
import { useState } from "react";

const App = () => {
  const [email, setemail] = useState("")
  const handlesubmit = (e) =>{
    e.preventDefault()
    setemail("")
    alert("bhej diya gya!")
  }
  console.log(email)
  return (
    <div>
      <center>
      <form onSubmit={handlesubmit} style={{marginTop:"100px"}}>
        <input value={email} onChange={(e)=>setemail(e.target.value)} type="email" name="email" placeholder="Enter Your Mail" />
        <br />
        <br />
        <button>submit</button>
      </form>
      </center>
    </div>
  );
};

export default App;
