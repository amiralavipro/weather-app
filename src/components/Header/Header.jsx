import React, { useState } from "react"
import "./Header.css"
import { FaSearch } from "react-icons/fa"

function Header({ onSearch }) {

  const [city, setCity] = useState("");

  const handleKeyPress = (e) => {
    if(e.key === "Enter") {
      onSearch(city);
    }
  }

  return(
    <div className="container">

      <div className="title">
        <h1>Weather App</h1>
      </div>

      <div className="search-bar">
        <FaSearch className="icon-left" />
        <input 
          type="text" 
          placeholder="Search..." 
          value={city} 
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyPress} />
      </div>
    </div>
  );
};

export default Header