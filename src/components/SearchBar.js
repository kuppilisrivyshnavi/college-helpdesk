function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <input
      type="text"
      placeholder="Search your question..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      style={{
        width: "80%",
        padding: "12px",
        margin: "20px",
        borderRadius: "8px"
      }}
    />
  );
}

export default SearchBar;