import { createContext, useState } from "react";
import ChildA from "./ChildA";

export const ThemeContext = createContext(); 

const Parent = () => {
  const [theme, setTheme] = useState("Light");

  return (
    <div>
      <ThemeContext.Provider value={{theme, setTheme}}>
        <div className={`h-[200px] w-[200px] border flex flex-col justify-center items-center ${theme==='light'?'bg-white':'bg-black'}`}>
          <ChildA />
        </div>
      </ThemeContext.Provider>
    </div>
  );
};

export default Parent;
