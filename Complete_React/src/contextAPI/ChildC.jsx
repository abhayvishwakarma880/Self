import { useContext } from "react"
import { ThemeContext } from './Parent'
import Button from "../component/Button"


const ChildC = () => {
  const { theme,setTheme } = useContext(ThemeContext)
  const handleTheme = () => {
    theme === 'light' ? setTheme('dark'): setTheme('light')
  }
  return (
    <div>
      <Button func={handleTheme} text="Change Theme" />
    </div>
  )
}

export default ChildC
