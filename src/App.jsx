import React from "react";

import './App.css'
import './assets/components/Footer/Footer.css';

import FruitContainer from "./assets/components/FruitContainer/FruitContainer.jsx";
import InputField from "./assets/components/InputField/InputField.jsx";
import SelectField from "./assets/components/SelectField/SelectField.jsx";
import TextareaField from "./assets/components/TextareaField/TextareaField.jsx";
import Button from "./assets/components/Button/Button.jsx";
import Header from "./assets/components/Header/Header.jsx";
import banner from "./assets/chatgpt_image_fruitbasket.png";

import Footer from "./assets/components/Footer/Footer.jsx";

function App() {
    // const [strawberryCounter, setStrawberryCounter] = React.useState(0);
    // const [bananaCounter, setBananaCounter] = React.useState(0);
    // const [appleCounter, setAppleCounter] = React.useState(0);
    // const [kiwiCounter, setKiwiCounter] = React.useState(0);
    // Niet meer nodig want ik gebruik nu de functie: handleFruitChange

    const [fruitCounter, setFruitCounter] = React.useState({
        strawberries: 0,
        bananas: 0,
        apples: 0,
        kiwis: 0
    })

    function handleFruitChange(fruitName, value) {
        setFruitCounter((previousState) => ({
            ...previousState,
            [fruitName]: value,
        }))

    }

    const [firstName, setFirstName] = React.useState("");
    const [lastName, setLastName] = React.useState("");
    const [age, setAge] = React.useState("");
    const [postalCode, setPostalCode] = React.useState("");
    const [deliveryFrequency, setDeliveryFrequency] = React.useState("");
    const [comment, setComment] = React.useState("");
    const [momentOfTheDay, setMomentOfTheDay] = React.useState("");
    const [tos, setTos] = React.useState(false);

    function resetAllStates() {
        setFruitCounter({
            strawberries: 0,
            bananas: 0,
            apples: 0,
            kiwis: 0
        })
    }

    function handleSubmit(event) {
        event.preventDefault();
        console.log("Verzonden");
        console.log([

            ["Kiwi's", fruitCounter.kiwis],
            ["Aardbeien", fruitCounter.strawberries],
            ["Bananen", fruitCounter.bananas],
            ["Appels", fruitCounter.apples],
            ["Voornaam", firstName],
            ["Achternaam", lastName],
            ["Leeftijd", age],
            ["Postcode", postalCode],
            ["Bezorgfrequentie", deliveryFrequency],
            ["Opmerking", comment],
            ["Akkoord voorwaarden", tos]
        ]);
    }

    return (
        <>

            <div className="outer-container">
                <div className="content-wrapper">
                    <Header
                        imgUrl={banner}/>
                    <div className="inner-container">

                        <form onSubmit={handleSubmit} className="container">
                            <section className="fruit-select-section">
                                <h1>Fruitmand bezorgservice</h1>
                                <FruitContainer
                                    fruitIcon={"🍓"}
                                    fruitName={"Aardbeien"}
                                    counter={fruitCounter.strawberries}
                                    setCounter={(value) => handleFruitChange("strawberries", value)}
                                    isActive={fruitCounter.strawberries > 0}
                                />

                                <FruitContainer
                                    fruitIcon={"🍌"}
                                    fruitName={"Bananen"}
                                    counter={fruitCounter.bananas}
                                    setCounter={(value) => handleFruitChange("bananas", value)}
                                    isActive={fruitCounter.bananas > 0}
                                />

                                <FruitContainer
                                    fruitIcon={"🍏"}
                                    fruitName={"Appels"}
                                    counter={fruitCounter.apples}
                                    setCounter={(value) => handleFruitChange("apples", value)}
                                    isActive={fruitCounter.apples > 0}
                                />

                                <FruitContainer
                                    fruitIcon={"🥝"}
                                    fruitName={"Kiwi's"}
                                    counter={fruitCounter.kiwis}
                                    setCounter={(value) => handleFruitChange("kiwis", value)}
                                    isActive={fruitCounter.kiwis > 0}
                                />
                                <Button
                                    type={"button"}
                                    onClick={resetAllStates}>
                                    Reset
                                </Button>
                            </section>

                            <section className="form-section">
                                <h2>Gegevens</h2>
                                <div className="input-wrapper">
                                    <InputField
                                        label={"Voornaam"}
                                        type={"text"}
                                        id={"firstName"}
                                        value={firstName}
                                        setterFunction={setFirstName}
                                    />

                                    <InputField
                                        label={"Achternaam"}
                                        type={"text"}
                                        id={"lastName"}
                                        value={lastName}
                                        setterFunction={setLastName}
                                    />

                                    <InputField
                                        label={"Leeftijd"}
                                        type={"number"}
                                        id={"age"}
                                        value={age}
                                        setterFunction={setAge}
                                    />

                                    <InputField
                                        label={"Postcode"}
                                        type={"text"}
                                        id={"postalCode"}
                                        value={postalCode}
                                        setterFunction={setPostalCode}
                                    />

                                    <SelectField
                                        label={"Bezorgfrequentie"}
                                        id={"deliveryFrequency"}
                                        value={deliveryFrequency}
                                        setterFunction={setDeliveryFrequency}
                                    >
                                        <option value="week">Iedere week</option>
                                        <option value="2weeks">Om de week</option>
                                        <option value="month">Iedere maand</option>
                                    </SelectField>
                                    <div className="radio-wrapper">
                                        <InputField
                                            label={"Overdag"}
                                            type={"radio"}
                                            value={"day"}
                                            name={"momentOfTheDay"}
                                            checked={momentOfTheDay === "day"}
                                            setterFunction={setMomentOfTheDay}
                                        />

                                        <InputField
                                            label={"'s Avonds"}
                                            type={"radio"}
                                            value={"evening"}
                                            name={"momentOfTheDay"}
                                            checked={momentOfTheDay === "evening"}
                                            setterFunction={setMomentOfTheDay}
                                        />
                                    </div>

                                    <TextareaField
                                        label={"Opmerking"}
                                        value={comment}
                                        id={"comment"}
                                        placeholder={"Typ hier een opmerking..."}
                                        setterFunction={setComment}
                                    />
                                    <div className="tov-wrapper">
                                        <InputField
                                            label={"Ik ga akkoord met de voorwaarden"}
                                            type={"checkbox"}
                                            id={"tos"}
                                            checked={tos}
                                            setterFunction={setTos}
                                        />
                                    </div>

                                    <Button
                                        type={"submit"}
                                    >
                                        Verzenden
                                    </Button>
                                </div>
                            </section>
                        </form>
                    </div>
                    <Footer
                        className={"footer"}
                    />
                </div>
            </div>

        </>
    )
}

export default App
