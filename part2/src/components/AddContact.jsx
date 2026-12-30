import { useState } from 'react'

const AddContact = ({onAdd}) => {
    const [name, setName] = useState('')
    const [number, setNumber] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        onAdd({ name, number })
        setName('')
        setNumber('')
    }

    return (
        <div>
            <h3>Add a new contact</h3>
            <form onSubmit={handleSubmit}>
                <div>
                    name: 
                    <input 
                    value={name}
                    onChange={event => setName(event.target.value)}
                    />
                </div>
                <div>
                    number:
                    <input 
                    value={number}
                    onChange={event => setNumber(event.target.value)}
                    />
                </div>
                <div>
                    <button type="submit">add</button>
                </div>
            </form>
      </div>
    )
}

export default AddContact