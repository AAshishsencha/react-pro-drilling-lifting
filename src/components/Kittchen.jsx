
import Food from "./Food"



function Kitchen({ homeItem, sendFood1, ffsend }) {
  return (
    <>
      <Food kitItem={homeItem} sendFood2={sendFood1} f2={ffsend} />
    </>
  )
}

export default Kitchen