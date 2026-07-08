import React from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="relative mb-8">
      <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />

      <input
        type="text"
        placeholder="Search your tasks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="
          w-full
          pl-14
          pr-5
          py-4
          rounded-2xl
          bg-white
          shadow-lg
          border
          border-gray-200
          focus:border-blue-500
          focus:ring-4
          focus:ring-blue-200
          outline-none
          transition-all
          duration-300
          text-gray-700
          placeholder-gray-400
        "
      />
    </div>
  );
};

export default SearchBar;