const Filter=({value, valueChange})=>{
    return(
        <div>
        Name : <input value={value} onChange={valueChange} />
        </div>
    )
}
export default Filter
