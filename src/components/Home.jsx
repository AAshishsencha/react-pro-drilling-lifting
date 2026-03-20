
import Kitchen from "./Kittchen"


function Home({ marketItem, sendFood, fsend }) {
  return (
    <>
      <Kitchen homeItem = {marketItem}  sendFood1={sendFood} ffsend = {fsend}/>
    </>
  )
}

export default Home