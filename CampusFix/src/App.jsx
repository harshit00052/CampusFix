import Navbar from "./components/navbar"
import Foot from "./components/footer.jsx"
import Main from "./pages/main_section.jsx"
import Lost_found from "./pages/Lost-Found.jsx"
import { Route, Routes } from "react-router-dom"

const App = () => {
  const lost_items = [
    {lost_item:'bottle', desc:'it was black and with red cap', location:'park', time:'26 jan 2026 9:30'},
    {lost_item:'bottle', desc:'it was black and with red cap', location:'park', time:'26 jan 2026 9:30'},
    {lost_item:'bottle', desc:'it was black and with red cap', location:'park', time:'26 jan 2026 9:30'}
  ]

  return(
    <div className="parent">
      <div className="head ">
        <Navbar />
      </div>

      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/Lost-Found' element={<Lost_found />} />
      </Routes>

      <footer className=" ">
        <Foot />
      </footer>
    </div>
  )
}

export default App