import FeatureLost from "../components/featureLost.jsx"
import Hero from "../components/hero.jsx"

const Main = () => {
    const lost_items = [
    {lost_item:'bottle', desc:'it was black and with red cap', location:'park', time:'26 jan 2026 9:30'},
    {lost_item:'bottle', desc:'it was black and with red cap', location:'park', time:'26 jan 2026 9:30'},
    {lost_item:'bottle', desc:'it was black and with red cap', location:'park', time:'26 jan 2026 9:30'}
  ]

  return(
    <main className="grid grid-rows-[100vh_60vh] px-10 py-10">
        <div className="section1">
          <Hero />
        </div>
        
        <div className="section2 border-t ">
          <div className="hero_head flex gap-10 pt-3">
            <h1 className="text-lg font-bold">Featured Lost Items</h1>
            <button className="cursor-pointer">See All</button>
          </div>
          <div className="grid grid-cols-[1fr_1fr]  px-10 py-10 ">
            {
            lost_items.map(function(elem, idx){
              return <FeatureLost key={idx} item={elem.lost_item} desc={elem.desc} loc={elem.location} time={elem.time}/>
            })
            }
          </div>
        </div>
    </main>
  )
}

export default Main