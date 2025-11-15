import { createContext, useState } from "react";

export const UserContext = createContext();

const Context = (props) => {
  const [users, setUsers] = useState([
    { id: 0, username: "abhay", city: "LKO" },
    { id: 1, username: "ajay", city: "GKP" },
    { id: 2, username: "Ankit", city: "khadda" },
  ]);
  console.log(props);

  return (
    <UserContext.Provider value={{ users, setUsers }}>
      {props.children}
    </UserContext.Provider>
  );
};

export default Context;
