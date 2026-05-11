// eslint-disable-next-line react/prop-types
function TextareaField({label,id,value,setterFunction,placeholder}){
    return (
        <>
            <label htmlFor={id}>{label}</label>
            <textarea
                id={id}
                value={value}
                placeholder={placeholder}
                onChange={(event) => setterFunction(event.target.value)}
            >

            </textarea>
        </>
    )
}
export default TextareaField;