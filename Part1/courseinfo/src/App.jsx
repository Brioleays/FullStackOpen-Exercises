const Header = (prop) => {
  
  return(
     <div>
        <h1>{prop.course.name}</h1>
    </div>
  )
}
const Part = (prop)=>{
  return(
    <p>
        {prop.part} {prop.exercises}
    </p>
  )
}
const Content =(prop)=>{
  return(
    <div>
      <Part part={prop.course.parts[0].name} exercises={prop.course.parts[0].exercises}/>
      <Part part={prop.course.parts[1].name} exercises={prop.course.parts[1].exercises}/>
      <Part part={prop.course.parts[2].name} exercises={prop.course.parts[2].exercises3}/>
    </div>
  )
}
const Total =(prop)=>{
  
  return(
    <div>
      <p>Number of exercises {prop.course.parts[0].exercises + prop.course.parts[1].exercises + prop.course.parts[2].exercises}</p>
    </div>
  )
}


const App = () => {
    const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header course = {course}/>
      <Content course={course}/>
      <Total course={course}/>
    </div>
  )
}
export default App
