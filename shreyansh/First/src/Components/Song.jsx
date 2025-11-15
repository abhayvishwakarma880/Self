import React from 'react'

const Song = () => {
  const data = [
    {name: "Mahiya Ve", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit"},
    {name: "Bhatar jb ", desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit"}
  ]
  const handleClickDownload = () => {
    alert("ok")
  }
  return (
    <div className='w-full h-screen bg-zinc-300 flex flex-col gap-10 justify-center item-center'>
      {data.map((a, index) => (
        <div className="w-90 px-3 py-2 bg-zinc-100 rounded-md">
        <h3 className='font-semibold text-xl'>{a.name}</h3>
        <p className='text-xs ,mt-2'>{a.desc}</p>
        <button onMouseOver={handleClickDownload} className='px-2 py-1 bg-blue-400 text-xs font-semibold text-zinc-100'>Play</button>
      </div>
      ))}
    </div>
  )
}

export default Song
