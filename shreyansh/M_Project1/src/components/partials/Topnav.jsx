
// import axios from "axios";
import { useEffect, useState } from "react";
import axios from "../../utils/axios";
import { NavLink } from 'react-router-dom'
import noimage from '../../../public/noimage.jpg'

function Topnav() {

  const [query, setQuery] = useState("")
  const [searches, setSearches] = useState([])
  
  const getSearches = async () => {
    try{
      // const d = await axios.get(`/search/multi?query=${query}`);
      // const { data }  = await axios.get(`https://www.omdbapi.com/?s=${query}&apikey=c391909b`);
      const { data }  = await axios.get(`?s=${query}&apikey=c391909b`);
      setSearches(data.Search)
      // console.log(d);
    }
    catch(error){
      console.log(error);
    }
  }

  useEffect(()=>{
    getSearches();
  },[query])

  return (
    <div className='w-full h-[10vh] relative flex justify-start ml-[20%] items-center '>
      <i className="text-zinc-400 text-3xl ri-search-line"></i>
      <input onChange={(e) => setQuery(e.target.value)} value={query} type="text" className='w-[50%] mx-10 p-5 text-xl outline-none border-none bg-transparent text-zinc-200 ' placeholder='Search Movie...' />
      {query.length > 0 && <i onClick={() => setQuery("")} class="text-zinc-400 text-3xl ri-close-fill"></i>}
      
      <div className='w-[50%] max-h-[50vh] bg-zinc-200 absolute top-full left-[5%] overflow-auto '>
        
        {searches ? searches.map((s,i) => 
          <NavLink key={i} className="flex items-center justify-start w-full p-5 font-semibold duration-300 border-b-2 hover:text-black hover:bg-zinc-300 text-zinc-600 border-zinc-100 " ><img src={s.Poster && s.Poster !== "N/A" ? s.Poster: noimage} className="h-[15vh] w-[15vh] object-cover rounded mr-5 shadow-" /><span>{s.Title}</span></NavLink>
        ): query.length > 0 && <NavLink className="flex max-h-[50vh] items-center justify-start w-full p-5 font-semibold duration-300 border-b-2 hover:text-black hover:bg-zinc-300 text-zinc-600 border-zinc-100 " ><img src="" alt="" /><span>No data</span></NavLink>}
        
      </div>
    </div>
  )
}

export default Topnav
