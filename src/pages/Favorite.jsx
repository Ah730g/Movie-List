import React from 'react';
import '../css/Favorites.css';
import MovieCard from '../components/MovieCard';
import { useFavoriteContext } from '../contexts/FavoriteContext';

export default function Favorite() {
  const { favorites } = useFavoriteContext();

  if (favorites) {
    return (
      <div className="movies-grid">
        {favorites.map((m) => {
          return <MovieCard movie={m} key={m.id} />;
        })}
      </div>
    );
  }
  return (
    <div className="favorites">
      <p>This is the favorite</p>
    </div>
  );
}
