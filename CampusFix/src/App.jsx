import Navbar from "./components/navbar"
import Hero from "./components/hero.jsx"
import Foot from "./components/footer.jsx"
import FeatureLost from "./components/featureLost.jsx"
import Main from "./pages/main.jsx"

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

      <>
        <Main />
      </>

      <footer className="px-10 ">
        <Foot />
      </footer>
    </div>
  )
}

export default App