import { useState } from "react"
import Button from "./Button"

function Message() {

  const [isLogin, setisLogin] = useState(false)

  const handle = () => {
    setisLogin(!isLogin)
  }

  return (
    <div className="mt-10">
      <h1 className="text-3xl text-center font-bold text-shadow-2xs text-red-500 ">Condition message Rendering</h1>
      {isLogin?<p className="text-3xl text-center font-bold text-shadow-2xs mt-10">Welcome Abhay</p>:<p className="text-3xl text-center font-bold text-shadow-2xs  mt-10">Please login first</p>}
      <div className="p-10 ml-15"><Button func={handle} text={isLogin?'logout':'login'}/></div>

    </div>
  )
}

export default Message
