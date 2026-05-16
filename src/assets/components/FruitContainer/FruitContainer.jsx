import "./FruitContainer.css";

function FruitContainer({fruitIcon, fruitName, counter, setCounter,isActive}) {
    return (
        <div className="fruit-container">
            <span className={`fruit-icon ${isActive ? "active":""}`}>{fruitIcon}</span><h2>{fruitName}</h2>

            <span className="button-wrapper">
                <button
                    className="button-minus"
                    type="button"
                    onClick={()=>setCounter(counter > 0 ? counter -1 : 0)}
                >
                -
            </button>

                <span className="counter">{counter}</span>

            <button
                className="button-plus"
                type="button"
                onClick={()=>setCounter(counter +1)}
            >
                +
            </button>

            </span>


        </div>
    )
}

export default FruitContainer;