import { useState } from 'react'

const UNIQUE_FIELDS = ['name', 'number']

const findDuplicateField = (persons, candidate) => {
  return UNIQUE_FIELDS.find(field => {
    return persons.some(person => person[field] === candidate[field])
  })
}

const filterByName = (persons, name) => {
  if (name.length === 0) {
    return persons
  }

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

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value)
  }

  const usersToShow = (searchTerm) => {
    const users = filterByName(persons, searchTerm)
    return users.map(user => <p key={user.id}>{user.name} {user.number}</p>)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        <h3>filter shown with</h3>
        <form>
          <input
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </form>
        
      </div>
      <div>
        <h3>Add a new contact</h3>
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
      </div>
      <h2>Numbers</h2>
      <div>
        {usersToShow(searchTerm)}
      </div>
    </div>
  )
}

export default App