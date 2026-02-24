"use client";

import React, { useContext } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { MyContext } from "@/app/context/Context";

const Search = () => {
  const { fetchData, searchTerm, setSearchTerm } =
    useContext(MyContext);

  
  const handleChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);

    if (value.trim() === "") {
      fetchData("search.php?f=a", null); 
    } else {
      fetchData(`search.php?s=${value}`, null);
    }
  };


  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (searchTerm.trim() === "") {
        fetchData("search.php?f=a", null);
      } else {
        fetchData(`search.php?s=${searchTerm}`, null);
      }

      setSearchTerm(""); 
    }
  };

 
  const handleClick = () => {
    if (searchTerm.trim() === "") {
      fetchData("search.php?f=a", null);
    } else {
      fetchData(`search.php?s=${searchTerm}`, null);
    }

    setSearchTerm("");
  };

  return (
    <div className="flex items-center gap-2 w-80 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm">
      
    
      <IoSearchOutline
        onClick={handleClick}
        className="text-gray-400 text-lg cursor-pointer"
      />

      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Search recipes..."
        className="w-full bg-transparent text-sm outline-none"
      />
    </div>
  );
};

export default Search;
