import { useState } from 'react'
const Button = ({btnText, btnFunc})=>{
  return(
    <>
    <button onClick={btnFunc}> {btnText}</button>
    </>
  )
}
const StatisticLine = ({ statisticText, statisticValue}) =>{  
    return(
    <>
    
    
      <tr>
        <td>{statisticText}</td>
        <td>{statisticValue}</td>
      </tr>
     
    
    </>
    
  )
}
const Statistics =({good,bad, neutral})=>{

  const total = neutral + bad + good
  const average = ()=> Math.round((parseFloat((good-bad)/total))*10)/10
  const percentage = () =>  Math.round((parseFloat(good/total)*100)*10)/10
    
  if (total > 0){
    return (
    <>
    <table>
      <tbody>
      <StatisticLine statisticText={"good"} statisticValue={good}/>
      <StatisticLine statisticText={"neutral"} statisticValue={neutral}/>
      <StatisticLine statisticText={"bad"} statisticValue={bad}/>
      <StatisticLine statisticText={"total"} statisticValue={bad+good+neutral}/>
      <StatisticLine statisticText={"average"} statisticValue={average()}/>
      <StatisticLine statisticText={"percentage"} statisticValue={percentage()}/>
      </tbody>
      </table>
      </>)
  }else{

    return(
      <>
      <p>no feedback given</p>
      </>
    )
  }
  
}
const App = () => {
  // save clicks of each button to its own state
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)
    const handleClickGood = () => {
    setGood(good+1)
    console.log('good is:', good)
  }
  const handleClickBad = () => {
    setBad(bad+1)
    console.log('bad is:', bad)
  }
  const handleClickNeutral = () => {
    setNeutral(neutral+1)
    console.log('neutral is:', neutral)
  }
  return (
    <div>
      <h1>give feedback</h1>
      <Button btnFunc={handleClickGood} btnText={'Good'}/>
      <Button btnFunc={handleClickNeutral} btnText={'Neutral'}/>
      <Button btnFunc={handleClickBad} btnText={'Bad'}/>
      <h2>Statistics</h2>
      <Statistics good ={good} bad={bad} neutral={neutral}/> 
    </div>
  )
}

export default App