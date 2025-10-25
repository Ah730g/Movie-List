import React from 'react';
import '../css/MovieCard.css';
import { useFavoriteContext } from '../contexts/FavoriteContext';

export default function MovieCard({ movie }) {
  const { isFavorite, addToFavorites, removeFromFavorites } =
    useFavoriteContext();

  function handleClick() {
    isFavorite(movie.id)
      ? removeFromFavorites(movie.id)
      : addToFavorites(movie);
  }
  return (
    <>
      <div className="movie-card">
        <div className="movie-poster">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.original_title}
          />
          <div className="movie-overlay"></div>
          <button
            className={`favorite-btn ${isFavorite(movie.id) ? 'active' : ''}`}
            onClick={handleClick}
          >
            ❤
          </button>
        </div>
        <div className="movie-info">
          <h3>{movie.original_title}</h3>
          <p>{movie.release_date?.split('-')[0]}</p>
        </div>
      </div>
    </>
  );
}
