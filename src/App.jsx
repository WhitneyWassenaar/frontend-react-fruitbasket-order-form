import React from "react";
import './App.css'
import FruitContainer from "./assets/components/FruitContainer.jsx";

function App() {
    const [strawberryCounter,setStrawberryCounter] = React.useState(0);
    const [bananaCounter,setBananaCounter] = React.useState(0);
    const [appleCounter,setAppleCounter] = React.useState(0);
    const [kiwiCounter,setKiwiCounter] = React.useState(0);

    function resetAllStates() {
        setStrawberryCounter(0);
        setBananaCounter(0);
        setAppleCounter(0);
        setKiwiCounter(0);
    }

  return (
    <>
        <form className="container">
            <h1>Fruitmand bezorgservice</h1>
            <FruitContainer
            fruitIcon={"🍓"}
            fruitName={"Aardbeien"}
            counter={strawberryCounter}
            setCounter={setStrawberryCounter}
            />

            <FruitContainer
                fruitIcon={"🍌"}
                fruitName={"Bananen"}
                counter={bananaCounter}
                setCounter={setBananaCounter}
            />

            <FruitContainer
                fruitIcon={"🍏"}
                fruitName={"Appels"}
                counter={appleCounter}
                setCounter={setAppleCounter}
            />

            <FruitContainer
                fruitIcon={"🥝"}
                fruitName={"Kiwi's"}
                counter={kiwiCounter}
                setCounter={setKiwiCounter}

            />
            <button
                type="button"
                onClick={resetAllStates}
            >
                Reset
            </button>
        </form>
    </>
  )
}

export default App
