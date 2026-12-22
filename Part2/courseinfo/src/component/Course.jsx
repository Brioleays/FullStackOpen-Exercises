const Header = ({course})=>{
    return(<>
        <h1>{course.name}</h1>
    </>)
}

const Content = ({parts})=>{
    
    return(
        <>
            {parts.map (part => <p key={part.id}>{part.name} {part.exercises}</p>)}
            
        </>
    )
}
const Course =({courses})=>{
    const total = courses.parts.reduce((sum,part) => {return sum + part.exercises},0)
    return(<>

    <Header course={courses}/>
    <Content parts={courses.parts}/>
    <p><strong>total of {total} excercises</strong></p>
    </>)
}
export default Course