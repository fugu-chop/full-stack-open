const SearchFilter = ({searchTerm, handleSearchChange}) => {
    return (
        <div>
        <h3>filter shown with</h3>
        <form>
          <input
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </form>
      </div>
    )
}

export default SearchFilter