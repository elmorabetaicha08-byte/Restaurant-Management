
import { useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function SearchBar() {
  const [search, setSearch] = useState("");

  return (
    <div className="search-bar">
      <FiSearch />
      <input
        type="search"
        placeholder="Rechercher..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
