import { useContext } from "react"
import { Mytheme } from "../App"


function Home() {
  const {theme, settheme} = useContext(Mytheme)
  
  return (
    <div>
      <section className={`text-5xl font-bold flex justify-center mt-30`}>
        <h1 className={`${theme?'text-white':'text-black'} duration-150`}>This site from Abhay</h1>
      </section>
    </div>
  )
}

export default Home
