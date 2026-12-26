import { useState } from 'react'  
import Filter from './component/filter.jsx'
import PersonForm from './component/PersonForm.jsx'
import Persons from './component/Persons.jsx'
const App = () => {
   const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [search, setSearch] = useState('')
  
  const handleNewName=(e)=>{
    e.preventDefault()
    setNewName(e.target.value)
    
  }
  const handleNewNumber=(e)=>{
    e.preventDefault()
    setNewNumber(e.target.value)
    
  }
  const handleSearch=(e)=>{
   setSearch(e.target.value)
    
  }
  const found = persons.filter(person=>person.name.toLowerCase().includes(search.toLowerCase()))
  const addPerson =(e)=>{
    e.preventDefault()
    if (!newName.trim()) return
    
    const nameExists = persons.some((person)=>newName.trim().toLowerCase()=== person.name.trim().toLowerCase())
    if(nameExists){
      alert(`${newName} is already added to phonebook`)
      return
    }else{
      setPersons(persons.concat({name: newName, number: newNumber, id:persons.length + 1}))
    }
    
    setNewName('')
    setNewNumber('')
  }
    
  return (
    <div>
      <h1>Phonebook</h1>
      <Filter value={search} valueChange={handleSearch}/>
      <h2>add a new</h2>
      <PersonForm addPerson={addPerson} newName={newName} addNewName={handleNewName} newNumber={newNumber} addNewNumber={handleNewNumber}/>
      <h2>Numbers</h2>
      <Persons found={found}/>
    </div>
  )
}
export default App