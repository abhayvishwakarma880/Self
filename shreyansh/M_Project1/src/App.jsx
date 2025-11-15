import { Route, Routes } from "react-router-dom"
import Home from "./components/Home"
import "./App.css"
import Me from "./components/Me"
function App() {

  return (
    <div className="bg-[#1F1E24] w-screen h-screen flex">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/me" element={<Me />} />
      </Routes>
    </div>
  )
}

export default App
