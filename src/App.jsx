import React from "react";
import './App.css'
import FruitContainer from "./assets/components/FruitContainer.jsx";

function App() {
const [counter,setCounter] = React.useState(0);

  return (
    <>
        <form className="container">
            <h1>Fruitmand bezorgservice</h1>
            <FruitContainer
            fruitIcon={"🍓"}
            fruitName={"Aardbeien"}
            counter={counter}
            />

            <FruitContainer
                fruitIcon={"🍌"}
                fruitName={"Bananen"}
                counter={counter}
            />

            <FruitContainer
                fruitIcon={"🍏"}
                fruitName={"Appels"}
                counter={counter}
            />

            <FruitContainer
                fruitIcon={"🥝"}
                fruitName={"Kiwi's"}
                counter={counter}
            />
            <button type="submit">Reset</button>
        </form>
    </>
  )
}

export default App
