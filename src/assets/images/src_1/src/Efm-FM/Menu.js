import React from 'react';
import { Link } from 'react-router-dom';  
import './Menu.css';

function Menu() {
    return (
        <nav className="menu-container">
            <ul>
                <li style={{ color: 'gray' }}>Gestion des Stagiaires</li>
                <li><Link to="/">Accueil</Link></li>
                <li><Link to="/">Stagiaires</Link></li>
                <li><Link to="/">Recherche</Link></li>
                <li><Link to="/">Ajouter Stagiaire</Link></li>
            </ul>
        </nav>
    );
}

export default Menu;
