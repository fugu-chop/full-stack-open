import { useState } from 'react'

const UNIQUE_FIELDS = ['name', 'number']

const findDuplicateField = (persons, candidate) => {
  return UNIQUE_FIELDS.find(field => {
    return persons.some(person => person[field] === candidate[field])
  })
}

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '0411111111' }
  ]) 
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const clearScreen = () => {
    setNewName('')
    setNewNumber('')
  }

  const handleAdd = (event) => {
    event.preventDefault()

    const newPerson = {name: newName, number: newNumber}
    const duplicateField = findDuplicateField(persons, newPerson)

    if (duplicateField) {
      alert(`${duplicateField} '${newPerson[duplicateField]}' is already added to phonebook`)
      clearScreen()
      return
    }

    setPersons(persons.concat({name: newName, number: newNumber}))
    clearScreen()
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <form>
        <div>
          name: 
          <input 
            value={newName}
            onChange={handleNameChange}
          />
        </div>
        <div>
          number:
          <input 
            value={newNumber}
            onChange={handleNumberChange}
          />
        </div>
        <div>
          <button 
            type="submit"
            onClick={handleAdd}
          >add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>
        {persons.map(person => <p key={person.name}>{person.name} {person.number}</p>)}
      </div>
    </div>
  )
}

export default App