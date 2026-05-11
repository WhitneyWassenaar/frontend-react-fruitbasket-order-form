// import React from "react";
import './App.css'
import FruitContainer from "./assets/components/FruitContainer.jsx";

function App() {
// const [counter,setCounter] = React.useState(0);

  return (
    <>
        <form className="container">
            <h1>Fruitmand bezorgservice</h1>
            <FruitContainer
            fruitIcon={"🍓"}
            fruitName={"Aardbeien"}
            />

            <FruitContainer
                fruitIcon={"🍌"}
                fruitName={"Bananen"}
            />

            <FruitContainer
                fruitIcon={"🍏"}
                fruitName={"Appels"}
            />

            <FruitContainer
                fruitIcon={"🥝"}
                fruitName={"Kiwi's"}
            />
            <button type="submit">Reset</button>
        </form>
    </>
  )
}

export default App
