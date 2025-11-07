import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { incrementLike } from './actions';

const BookCard = ({ book, index }) => {
  const likes = useSelector(state => state[index].likes);
  const dispatch = useDispatch();

  const handleLike = () => {
    dispatch(incrementLike(index));
  };

  return (
    <div className="book-card">
      <img src={book.poster} alt={book.titre} />
      <h2>{book.titre}</h2>
      <p>Auteur: {book.Auteur}</p>
      <p>Édition: {book.Edition}</p>
      <button onClick={handleLike}>Like</button>
      <p>{likes} Likes</p>
    </div>
  );
};

export default BookCard;
