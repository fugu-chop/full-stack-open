const AddContact = ({newName, handleNameChange, newNumber, handleNumberChange, handleAdd}) => {
    return (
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
    )
}

export default AddContact