// src/components/SearchBar.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Paper, IconButton } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm) {
      navigate(`/search/${searchTerm}`);
      setSearchTerm("");
    }
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        borderRadius: 20,
        border: "1px solid #3d3d3d",
        pl: 2,
        boxShadow: "none",
        mr: { sm: 5 },
        backgroundColor: "#1e1e1e", /* Dark background for search bar */
        display: "flex",
        alignItems: "center",
      }}
    >
      <input
        className="search-bar"
        placeholder="Search..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <IconButton type="submit" sx={{ p: "10px", color: "#888", transition: "color 0.3s ease-in-out", '&:hover': { color: 'white' } }}>
        <SearchIcon />
      </IconButton>
    </Paper>
  );
};

export default SearchBar;