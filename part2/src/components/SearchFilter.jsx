// Removed the <form> tag as browser has default behaviour
// which clears state if you hit 'Enter' (form submission).
// The search doesn't submit anything, so form is not
// semantically required.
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