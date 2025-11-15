
import { NavLink } from "react-router-dom";

function Sidenav() {
  

  return (
    <>
      <div className="w-[20%] h-full border-r-2 border-zinc-400 p-6 ">
        <h1 className="text-2xl font-bold text-white ">
          <i className="text-[#6556CD] ri-tv-fill mr-3 "></i>
          <span>Abhay.</span>
        </h1>

        <nav className="flex flex-col gap-1 text-xl text-zinc-400 ">
          <h1 className="mt-5 mb-2 text-xl font-semibold text-white ">New Feeds</h1>
          <NavLink className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3 " ><i className="mr-2 ri-fire-fill"></i>Trending</NavLink>
          <NavLink className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3 "><i className="mr-2 ri-bard-fill"></i>Papular</NavLink>
          <NavLink className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3 "><i className="mr-2 ri-movie-2-ai-line"></i>Movies</NavLink>
          <NavLink className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3 "><i className="mr-2 ri-tv-line"></i>Tv shows</NavLink>
          <NavLink className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3 "><i className="mr-2 ri-team-fill"></i>People</NavLink>
        </nav>

        <hr className="h-px border-none bg-zinc-400" />


        <nav className="flex flex-col gap-1 text-xl text-zinc-400 ">
          <h1 className="mt-5 mb-2 text-xl font-semibold text-white ">Website Information</h1>
          <NavLink className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3 " ><i className="mr-2 ri-information-fill"></i>About Abhay</NavLink>
          <NavLink className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-3 "><i className="mr-2 ri-phone-fill"></i>Contact</NavLink>
        </nav>

      </div>
    </>
  );
}

export default Sidenav;
