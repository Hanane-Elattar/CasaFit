import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteArticle } from './action';

const ListArticle = () => {
  const articles = useSelector(state => state.articles); 
  const dispatch = useDispatch();

  const handleDelete = (id) => {
    dispatch(deleteArticle(id)); 
  };

  return (
    <div>
      <h2>Liste des Articles</h2>
      <ul>
        {articles.map(article => (
          <li key={article.id}>
            {article.designation} - {article.famille}
            <button onClick={() => handleDelete(article.id)}>Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListArticle;