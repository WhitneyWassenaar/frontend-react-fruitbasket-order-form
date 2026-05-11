// eslint-disable-next-line react/prop-types
function SelectField({label,id,value,setterFunction,children}){
    return (
        <>
            <label htmlFor={id}>{label}</label>
            <select
                id={id}
                value={value}
                onChange={(event) => setterFunction(event.target.value)}
            >
                {children}
            </select>
        </>
    )
}
export default SelectField;