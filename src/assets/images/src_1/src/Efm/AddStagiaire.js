// Q10

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { ajouterStagiaire } from './StagiaireSlice';
import './AddStagiaire.css';


const AddStagiaire = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    image: '',
    nom: '',
    prenom: '',
    filiere: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(ajouterStagiaire(formData));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="image"
        placeholder="Saisir le lien de l'image"
        value={formData.image}
        onChange={handleChange}
      />
      <input
        type="text"
        name="nom"
        placeholder="Saisir le nom"
        value={formData.nom}
        onChange={handleChange}
      />
      <input
        type="text"
        name="prenom"
        placeholder="Saisir le prénom"
        value={formData.prenom}
        onChange={handleChange}
      />
      <input
        type="text"
        name="filiere"
        placeholder="Saisir la filière"
        value={formData.filiere}
        onChange={handleChange}
      />
      <button type="submit">Ajouter</button>
    </form>
  );
};

export default AddStagiaire;