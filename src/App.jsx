import React from "react";
import './App.css'
import FruitContainer from "./assets/components/FruitContainer.jsx";

function App() {
    const [strawberryCounter, setStrawberryCounter] = React.useState(0);
    const [bananaCounter, setBananaCounter] = React.useState(0);
    const [appleCounter, setAppleCounter] = React.useState(0);
    const [kiwiCounter, setKiwiCounter] = React.useState(0);

    const [tos,setTos] = React.useState(false);

    function resetAllStates() {
        setStrawberryCounter(0);
        setBananaCounter(0);
        setAppleCounter(0);
        setKiwiCounter(0);
    }

    function handleSubmit(event) {
       event.preventDefault();
            console.log("Verzonden");
            console.log(
                {
                    kiwiCounter:setKiwiCounter,
                    strawberryCounter:setStrawberryCounter,
                    bananaCounter:setBananaCounter,
                    appleCounter:setAppleCounter
                });
    }



    return (
        <>
            <form onSubmit={handleSubmit} className="container">
                <section className="fruit-select-section">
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
                </section>

                <section className="form-section">

                    <label htmlFor="firstName">Voornaam</label>
                    <input type="text" id="firstName"/>

                    <label htmlFor="lastName">Achternaam</label>
                    <input type="text" id="lastName"/>

                    <label htmlFor="age">Leeftijd</label>
                    <input type="number" id="age"/>

                    <label htmlFor="postalCode">Postcode</label>
                    <input type="text" id="postalCode"/>

                    <label htmlFor="deliveryFrequency">Bezorgfrequentie</label>
                    <select id="deliveryFrequency">
                        <option value="week">Iedere week</option>
                        <option value="2weeks">Om de week</option>
                        <option value="month">Iedere maand</option>
                    </select>

                    <label htmlFor="deliveryMomnent">
                    <input
                        type="radio"
                        name="momentOfTheDay"
                        value="day"
                    />
                        Overdag
                    </label>

                    <label htmlFor="deliveryMoment">
                    <input
                        type="radio"
                        name="momentOfTheDay"
                        value="evening"
                    />
                        {/* eslint-disable-next-line react/no-unescaped-entities */}
                        's Avonds
                    </label>

                    <label htmlFor="comment">Opmerking</label>
                    <textarea id="comment" placeholder="Typ hier een opmerking..."></textarea>

                    <label htmlFor="tos">
                        <input
                            type="checkbox"
                            id="tos"
                            checked={tos}
                            onChange={(event)=> setTos(event.target.checked)}
                        />
                        Ik ga akkoord met de voorwaarden
                    </label>

                    <button
                        type="submit"
                    >
                        Verzend
                    </button>

                </section>


            </form>
        </>
    )
}

export default App
