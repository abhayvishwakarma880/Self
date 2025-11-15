import { Route, Routes } from "react-router-dom";
import Home from "./component/Home";
import Todo from "./component/Todo";
import Routess from "./component/Routess";
import Message from "./component/Message";
import Timers from "./component/Timers";
import Reff from "./component/Reff";
import Parent from "./contextAPI/Parent";
import { MdDarkMode, MdLightMode } from "react-icons/md";
import { createContext, useState } from "react";
import ProtectedRoute from "./component/ProtectedRoute";
import Login from "./component/Login";

export const Mytheme = createContext();

function App() {
  const [isAuth, setIsAuth] = useState(false);
  const [theme, settheme] = useState(false);

  const handleTheme = () => {
    settheme(!theme);
  };

  return (
    <div className={`h-screen w-full ${theme?'bg-zinc-900':'bg-zinc-50'} duration-150 overflow-y-hidden`}>
      <div className="fixed top-5 right-4 duration-200 cursor-pointer" onClick={handleTheme}>
        {theme ? (
          <MdLightMode className="text-2xl text-white" />
        ) : (
          <MdDarkMode className="text-2xl" />
        )}
      </div>
      <Mytheme.Provider value={{theme,settheme}}>
        <Routess />
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/todo" element={<Todo />} /> */}
           <Route
            path="/todo"
            element={
              <ProtectedRoute isAuth={isAuth}>
                <Todo />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login setIsAuth={setIsAuth} />} />
          <Route path="/message" element={<Message />} />
          <Route path="/timer" element={<Timers />} />
          <Route path="/reff" element={<Reff />} />
          <Route path="/context" element={<Parent />} />
        </Routes>
      </Mytheme.Provider>
    </div>
  );
}

export default App;
