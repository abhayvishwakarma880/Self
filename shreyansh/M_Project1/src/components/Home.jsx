import { useEffect, useState } from "react";
import Sidenav from "./partials/Sidenav";
import Topnav from "./partials/Topnav";
import axios from "../utils/axios";
import Header from "./partials/Header";
import HorizontalCards from "./partials/HorizontalCards";
import Dropdown from "./partials/Dropdown";

function Home() {
  document.title = "Project 1 | home Page";

  const [wallpaper, setwallpaper] = useState(null);
  const [trending, settrending] = useState([]);
  const [category, setcategory] = useState("all");

  // get header image
  const GetHeaderWallpaper = async () => {
    try {
      const { data } = await axios.get(`?s=hero&apikey=c391909b`);
      let randomdata =
        data.Search[(Math.random() * data.Search.length).toFixed()];
      setwallpaper(randomdata);
    } catch (error) {
      console.log(error);
    }
  };
  // console.log(wallpaper);

  // get trending movies
  const GetTrending = async () => {
    try {
      const { data } = await axios.get(`?s=${category}&apikey=c391909b`);
      settrending(data.Search || []);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    GetTrending();
    !wallpaper && GetHeaderWallpaper();
  }, [category]);
  // console.log(trending);
  // console.log(category);
  

  return wallpaper && trending ? (
    <>
      <Sidenav />
      <div className="w-[80%] h-full overflow-x-hidden overflow-y-auto">
        <Topnav />
        <Header data={wallpaper} />
        <div className="flex justify-between p-5 ">
          <h1 className="text-3xl text-zinc-200 font-semibold">Trending</h1>
          <Dropdown
            title="Filter"
            option={["tv show", "movie", "series", "all"]}
            func={(e)=>setcategory(e.target.value)}
          />
        </div>
        <HorizontalCards data={trending}  />
      </div>
    </>
  ) : (
    <h1 className="text-5xl text-red-500 font-bold my-auto mx-auto">Loading...</h1>
  )
}

export default Home;
