


function Food({kitItem , sendFood2 , f2}){
    console.log(kitItem);
    let items = [];

      for(let key in kitItem){
      items.push (<p>{ kitItem[key]}</p>)
    }
  return( 
    <>
    <h2>Paneer ke sabje bnane ka saman 🍪🍚🔪🍽️🧑🥘</h2>
    { items }
    {/* //    Object.keys(kitItem).map((it) => {
    //     return <p>{kitItem[it]}</p>
    //    }) */}

    <button onClick={() => {
        sendFood2("Paneer ke Sabje Ready ha kha loo 🍽️")
    }}>cook food 👨🏼‍🍳</button>

    <button onClick={() => {
        f2("Food is prepared by Shyam Patidar ");
    }}> who make food :</button>

    </>
  )
}

export default Food