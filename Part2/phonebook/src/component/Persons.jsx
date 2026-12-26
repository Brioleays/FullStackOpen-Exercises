const Persons =({found})=>{
    return(
        <>
            {found.map(person => <p key={person.name}>{person.name} {person.number}</p>)}
        </>
    )
}
export default Persons