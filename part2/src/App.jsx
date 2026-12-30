import { useState } from 'react'
import SearchFilter from './components/SearchFilter'
import AddContact from './components/AddContact'
import Persons from './components/Persons'

const UNIQUE_FIELDS = ['name', 'number']

const findDuplicateField = (persons, candidate) => {
  return UNIQUE_FIELDS.find(field => {
    return persons.some(person => person[field] === candidate[field])
  })
}

const filterByName = (persons, name) => {
  return persons.filter(person => person.name.toLowerCase().includes(name.toLowerCase()))
}

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 }
  ])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [lastID, setLastID] = useState(persons.length)

  const handleNameChange = (event) => {
    setNewName(event.target.value)
  }

  const clearScreen = () => {
    setNewName('')
    setNewNumber('')
  }

  const handleAdd = (event) => {
    event.preventDefault()

    const newID = lastID + 1
    const newPerson = {name: newName, number: newNumber, id: newID}
    const duplicateField = findDuplicateField(persons, newPerson)

    if (duplicateField) {
      alert(`${duplicateField} '${newPerson[duplicateField]}' is already added to phonebook`)
      clearScreen()
      return
    }

    setPersons(persons.concat({name: newName, number: newNumber, id: newID}))
    setLastID(newID)
    clearScreen()
  }

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value)
  }

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <SearchFilter 
        searchTerm={searchTerm}
        handleSearchChange={handleSearchChange}
      />
      <AddContact
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
        handleAdd={handleAdd}
      />
      <Persons
        persons={filterByName(persons, searchTerm)}
      />
    </div>
  )
}

export default App