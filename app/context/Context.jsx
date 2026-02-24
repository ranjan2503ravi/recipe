"use client";
import axios from "axios";
import React, { createContext, useState, useEffect } from "react";

export const MyContext = createContext();
export const API_URL = "https://www.themealdb.com/api/json/v1/1/";

const Context = ({ children }) => {
  const [Data, setData] = useState(null);
  const [selectedCuisine, setSelectedCuisine] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchData = async (endpoint, cuisine = null) => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL + endpoint);
      setData(res.data.meals || []);
      setSelectedCuisine(cuisine);
    } catch (error) {
      console.log(error);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  // Default load
  useEffect(() => {
    fetchData("search.php?f=a", null);
  }, []);

  return (
    <MyContext.Provider
      value={{
        Data,
        fetchData,
        selectedCuisine,
        searchTerm,
        setSearchTerm,
        loading,
      }}
    >
      {children}
    </MyContext.Provider>
  );
};

export default Context;
