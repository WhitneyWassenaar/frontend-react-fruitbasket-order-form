// eslint-disable-next-line react/prop-types
function InputField({label,type,id,value,setterFunction,checked,name}) {
    return (
        <>
            <label htmlFor={id}>{label}</label>
            <input
                type={type}
                id={id}
                value={value}
                checked={checked}
                name={name}
                onChange={(event)=>
                    type === "checkbox"
                        ? setterFunction(event.target.checked)
                        : setterFunction(event.target.value)}
            />
        </>
    )
}

export default InputField;