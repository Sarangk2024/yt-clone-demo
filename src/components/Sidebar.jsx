// src/components/Sidebar.jsx
import React from "react";
import { Stack } from "@mui/material";

const categories = [
  { name: "New" },
  { name: "Music" },
  { name: "Sports" },
  { name: "Gaming" },
  { name: "Movies" },
];

const Sidebar = ({ selectedCategory, setSelectedCategory }) => (
  <Stack
    direction="row"
    sx={{
      overflowY: "auto",
      height: { sx: "auto", md: "95%" },
      flexDirection: { md: "column" },
      p: 1,
    }}
  >
    {categories.map((category) => (
      <button
        className={`category-btn ${category.name === selectedCategory ? 'active' : ''}`}
        onClick={() => setSelectedCategory(category.name)}
        key={category.name}
      >
        <span>{category.name}</span>
      </button>
    ))}
  </Stack>
);

export default Sidebar;