import React, { useState } from 'react';
import './Search.css'; 

function RechercheStagiaire({ searchTerm, setSearchTerm }) {
    return (
        <div className="search-container">
            <input
                type="text"
                placeholder="Rechercher par nom"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
            />
        </div>
    );
}

export default RechercheStagiaire;
