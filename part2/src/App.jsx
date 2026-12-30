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
  const [searchTerm, setSearchTerm] = useState('')
  const [lastID, setLastID] = useState(persons.length)

  const addPerson = (contact) => {
    const duplicateField = findDuplicateField(persons, contact)

    if (duplicateField) {
      alert(`${duplicateField} '${contact[duplicateField]}' is already added to phonebook`)
      return
    }

    const id = lastID + 1
    setPersons(persons.concat({ ...contact, id }))
    setLastID(id)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <SearchFilter 
        searchTerm={searchTerm}
        handleSearchChange={event => setSearchTerm(event.target.value)}
      />
      <AddContact
        onAdd={addPerson}
      />
      <Persons
        persons={filterByName(persons, searchTerm)}
      />
    </div>
  )
}

export default App