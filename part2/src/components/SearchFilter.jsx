const SearchFilter = ({searchTerm, handleSearchChange}) => {
    return (
        <div>
            <h3>filter shown with</h3>
            <input
                value={searchTerm}
                onChange={handleSearchChange}
            />
        </div>
    )
}

export default SearchFilter