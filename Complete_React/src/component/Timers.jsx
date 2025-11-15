import { useEffect, useState } from "react"
import Button from "./Button"

function Timers() {
  const [modal, setmodal] = useState(false)

  const [time, setTime] = useState({"hour":0,"minut":0,"second":0})
  const [isRunning, setisRunning] = useState(false)

  // console.log(isRunning);
  
  const handleChange = (e) => {
    setTime({...time, [e.target.name]:e.target.value})
  }
  
  const handleStart = () => {
    setTime(()=> ({
      ...time, second: Math.max(0, time.second - 1)
    }))
  }
  useEffect(() => {
  let timerId;

  if (isRunning) {
    timerId = setInterval(() => {
      setTime((prevTime) => {
        let { hour, minut, second } = prevTime;

        // Jab pura time 0 ho jaye to timer band kar de
        if (hour === 0 && minut === 0 && second === 0) {
          clearInterval(timerId);
          setisRunning(false);
          return prevTime;
        }

        // Seconds kam karne ki logic
        if (second > 0) {
          second -= 1;
        } else if (minut > 0) {
          minut -= 1;
          second = 59;
        } else if (hour > 0) {
          hour -= 1;
          minut = 59;
          second = 59;
        }

        return { hour, minut, second };
      });
    }, 1000);
  }

  return () => clearInterval(timerId);
}, [isRunning]);


  const handleModal = () => {
    setmodal(!modal)
    // setTime({"hour":0,"minut":0,"second":0})
  }
  const reset = () => {
    setTime({"hour":0,"minut":0,"second":0})
  }
  return (
    <div className="mt-30">
      <div className="text-center mb-10"><Button text="Set Timer" func={handleModal} /></div>
      <div className={`w-[25%] h-[37vh] bg-pink-200 rounded ${modal?'block':'hidden'}  absolute top-[40vh] left-[38%]`}>
        <div className="flex justify-evenly p-2">
          <h2 className="text-2xl font-semibold">Hour:</h2>
          <input name="hour" value={time.hour} onChange={handleChange} type="text" placeholder="Enter Hour" className="border rounded outline-none p-2" />
        </div>
        <div className="flex justify-evenly p-2">
          <h2 className="text-2xl font-semibold">Minuts:</h2>
          <input name="minut" value={time.minut} onChange={handleChange} type="text" placeholder="Enter Minut" className="border rounded outline-none p-2" />
        </div>
        <div className="flex justify-evenly p-2">
          <h2 className="text-2xl font-semibold">second:</h2>
          <input name="second" value={time.second} onChange={handleChange} type="text" placeholder="Enter Second" className="border rounded outline-none p-2" />
        </div>
        <div className="text-center">
          <Button text="Set" color="bg-green-500 text-white w-[80%]" func={handleModal} />
        </div>
      </div>

      <h1 className="text-5xl text-black text-center font-bold" style={{fontFamily:"tahoma, italic"}}>{time.hour}:{time.minut}:{time.second}</h1>

      <div className="text-center mt-10 flex justify-center gap-5">
        <Button func={()=>setisRunning(true)} text="Start" color="bg-green-500 text-white hover:bg-green-600" />
        <Button func={()=>setisRunning(false)} text="Stop" color="bg-red-500 text-white hover:bg-red-600" />
        <Button text="Reset" func={reset} color="bg-yellow-500 text-white hover:bg-yellow-600" /></div>
    </div>
  )
}

export default Timers
