
function Footer() {
  return (
    <div className="w-full">
      <div className="max-w-4xl mx-auto py-10 flex gap-16">
        <div className="basis-1/2">
          <h1 className="text-[7rem] font-semibold leading-none tracking-tight">Refokus.</h1>
        </div>
        <div className="basis-1/2 flex gap-4">
          <div className="basis-1/3">
            <h4 className="mb-10 text-zinc-500 capitalize">socails</h4>
            {["Instagram", "Twitter (X?)", "LinkedIn"].map((item,index)=>(<a className="block mt-2 capitalize text-zinc-600">{item}</a>))}
          </div>
          <div className="basis-1/3">
            <h4 className="mb-10 text-zinc-500 capitalize">socails</h4>
            {["Instagram", "Twitter (X?)", "LinkedIn"].map((item,index)=>(<a className="block mt-2 capitalize text-zinc-600">{item}</a>))}
          </div>
          <div className="basis-1/2">
            <p>Reofus is a pioneering digital agency driven by design and empowered by technology</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
