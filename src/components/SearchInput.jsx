import { useState } from "react";

function SearchInput({ onSearch, initialText }) {
  const [query, setQuery] = useState(initialText);
  const onSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };
  return (
    <form onSubmit={onSubmit}>
      <div className="input-group mb-3">
        <input
          type="search"
          className="form-control rounded"
          placeholder="Search an Anime"
          onChange={(e) => setQuery(e.target.value)}
          value={query}
        />
        <button type="submit" className="btn btn-primary">
          Search
        </button>
      </div>
    </form>
  );
}

export default SearchInput;
