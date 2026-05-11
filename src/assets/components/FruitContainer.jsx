import "./FruitContainer.css";
// eslint-disable-next-line react/prop-types
function FruitContainer({fruitIcon, fruitName}) {
    return (
        <div className="fruit-container">
            <h2>{fruitIcon}{fruitName}</h2>
            <button type="button">-</button>
            <button type="button">+</button>
            <button type="submit">Reset</button>
        </div>
    )
}

export default FruitContainer;