import Home from "./Home"
import { useState } from "react"

function Market() {
  const [food, setFood] = useState("");
  const [maker, setmaker] = useState("None")
  const [item, setItem] = useState({
    p1: "Panner",
    p2: "Masala",
    p3: "oil",
    p4: "iceCream",
    p5: "Milk"
  })
  return (
    <div className="container">
      <h2>Cooked Food : {food}</h2>
      <Home marketItem={item} sendFood={setFood} fsend={setmaker} />
      <h2>food is prepared by :  {maker}</h2>
    </div>
  )
}

export default Market