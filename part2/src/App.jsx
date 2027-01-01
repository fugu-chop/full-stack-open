import { useState, useEffect } from 'react'
import axios from 'axios'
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
  useEffect(() => {
    axios
      .get('http://localhost:3001/persons')
      .then(response => {
        const responseData = response.data

        setPersons(responseData)
        setLastID(responseData.length)
      });
  }, [])

  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [lastID, setLastID] = useState(0)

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

  return (
    <div>
      <h2>Phonebook</h2>
      <SearchFilter 
        searchTerm={searchTerm}
        handleSearchChange={event => setSearchTerm(event.target.value)}
      />
      <AddContact
        newName={newName}
        handleNameChange={event => setNewName(event.target.value)}
        newNumber={newNumber}
        handleNumberChange={event => setNewNumber(event.target.value)}
        handleAdd={handleAdd}
      />
      <Persons
        persons={filterByName(persons, searchTerm)}
      />
    </div>
  )
}

export default App