import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addArticle } from './action';

const AddArticle = () => {
  const [designation, setDesignation] = useState('');
  const [famille, setFamille] = useState('');
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (designation && famille) {
      const newArticle = {
        id: Date.now(),
        designation,
        famille,
      };
      dispatch(addArticle(newArticle)); 
      setDesignation('');
      setFamille('');
    }
  };

  return (
    <div>
      <h2>Ajouter un Article</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Désignation"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
        />
        <input
          type="text"
          placeholder="Famille"
          value={famille}
          onChange={(e) => setFamille(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
};

export default AddArticle;