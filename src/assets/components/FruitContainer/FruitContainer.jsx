import "./FruitContainer.css";

function FruitContainer({fruitIcon, fruitName, counter, setCounter,isActive}) {
    return (
        <div className={`fruit-container ${isActive ? "active" : ""}`}>
            <h2>{fruitIcon}{fruitName}</h2>

            <button
                type="button"
                onClick={()=>setCounter(counter > 0 ? counter -1 : 0)}
            >
                -
            </button>

            <p>{counter}</p>

            <button
                type="button"
                onClick={()=>setCounter(counter +1)}
            >
                +
            </button>
        </div>
    )
}

export default FruitContainer;