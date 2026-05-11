import "./FruitContainer.css";
// eslint-disable-next-line react/prop-types
function FruitContainer({fruitIcon, fruitName, counter, setCounter}) {
    return (
        <div className="fruit-container">
            <h2>{fruitIcon}{fruitName}</h2>
            <button type="button">-</button>
            <p>{counter}</p>
            <button type="button">+</button>

        </div>
    )
}

export default FruitContainer;