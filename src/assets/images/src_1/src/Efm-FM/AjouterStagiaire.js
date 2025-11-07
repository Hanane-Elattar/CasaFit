// Q3

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Ajout.css';

function AjouterStagiaire({ ajouterStagiaire }) {
    const [nom, setNom] = useState('');
    const [prenom, setPrenom] = useState('');
    const [ville, setVille] = useState('');
    const [fil, setFil] = useState('');
    const [photo, setPhoto] = useState('');

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (nom && prenom && ville && fil && photo) {
            ajouterStagiaire({ nom, prenom, Ville: ville, Fil: fil, photo });
            navigate('/');
        } else {
            alert('Veuillez remplir tous les champs.');
        }
    };

    return (
        <div>
            <h2>Ajouter un nouveau stagiaire</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nom"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Prénom"
                    value={prenom}
                    onChange={(e) => setPrenom(e.target.value)}
                />
                <select
                    value={ville}
                    onChange={(e) => setVille(e.target.value)}
                    required
                >
                    <option value="">Sélectionner une ville</option>
                    <option value="Fes">Fes</option>
                    <option value="Tanger">Tanger</option>
                    <option value="Casablanca">Casablanca</option>
                    <option value="Marrakech">Marrakech</option>
                    <option value="Rabat">Rabat</option>
                </select>
                <input
                    type="text"
                    placeholder="Filière"
                    value={fil}
                    onChange={(e) => setFil(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="URL de la photo"
                    value={photo}
                    onChange={(e) => setPhoto(e.target.value)}
                />
                <button type="submit">Ajouter</button>
            </form>
        </div>
    );
}

export default AjouterStagiaire;
