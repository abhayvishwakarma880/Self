import { useState } from "react"
import { useLocation } from "react-router-dom"


function Todo() {
  const location = useLocation()
  console.log(location);
  const [work, setwork] = useState("")
  const [saveWork, setsaveWork] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    setsaveWork([...saveWork, work])
    setwork("")
  }
  const handleDelete = (i) => {
    const newList = saveWork.filter((_,a)=> a !== i)
    setsaveWork(newList)
  }
  return (
    <div className="flex">
      <div className="shadow-lg border-t w-[25vw] h-screen flex flex-col justify-start items-center gap-10 bg-white overflow-hidden">
        <form>
          <input onChange={(e)=>setwork(e.target.value)} value={work} type="text" name="work" placeholder="Enter Your Work.." className="border px-3 rounded p-2 mt-10 outline-none " />
          <div>
            <button onClick={handleSubmit} className="px-5 py-2 bg-black text-white mt-2 font-semibold rounded-lg cursor-pointer hover:bg-orange-600 ">Add Word</button>
          </div>
        </form>
      </div>
      <div className="w-[75vw] p-10">
        <h1 className="text-2xl font-semibold">My work</h1>
        <div className="mt-5">
          {saveWork.map((a,i)=>(
            <div key={i} className="flex w-[70%] border-b hover:bg-zinc-100 duration-200 justify-between items-center px-10 py-2 mb-2">
              <h1>{i+1} . {a}</h1>
              <button onClick={()=>handleDelete(i)} className="px-5 py-2 bg-black text-white font-semibold rounded-lg cursor-pointer hover:bg-orange-600 ">Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Todo
