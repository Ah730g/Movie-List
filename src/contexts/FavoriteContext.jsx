import { useState, createContext, useContext, useEffect } from 'react';

const FavoriteContext = createContext([]);
export const useFavoriteContext = () => useContext(FavoriteContext);

export default function FavoriteProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    // setFavorites(JSON.parse(localStorage.getItem('favorites')));
  }, []);

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (movie) => {
    setFavorites([...favorites, movie]);
  };
  const removeFromFavorites = (id) => {
    setFavorites(
      favorites.filter((f) => {
        return f.id !== id;
      })
    );
  };
  const isFavorite = (id) => {
    return favorites.some((f) => f.id == id);
  };

  const values = {
    favorites,
    isFavorite,
    addToFavorites,
    removeFromFavorites,
  };
  return (
    <FavoriteContext.Provider value={values}>
      {children}
    </FavoriteContext.Provider>
  );
}
