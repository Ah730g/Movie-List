import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import '../css/Home.css';
import { getMovieByQuerey, getPopularMovies } from '../services/Api';

export default function Home() {
  const [inputValue, setInputValue] = useState('');
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovies = async () => {
      try {
        const list = await getPopularMovies();
        console.log(list);
        setMovies(list);
      } catch (erro) {
        console.log(erro);
        setError('Can Fetch The Popular Movies....');
      } finally {
        setLoading(false);
      }
    };
    getMovies();
  }, []);

  async function handleOnSumbit(e) {
    e.preventDefault();
    if (!inputValue.trim()) return;
    if (loading) return;

    setLoading(true);
    try {
      const list = await getMovieByQuerey(inputValue);
      console.log(list);
      setMovies(list);
      setError(null);
    } catch (err) {
      console.log(err);
      setError('Faild Fetching Movies By Query....');
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="home">
      <form onSubmit={handleOnSumbit} className="search-form">
        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Name Of Movie....."
          className="search-input"
        />
        <button value="submit" type="submit" className="search-button">
          submit
        </button>
      </form>

      {error && <div>{error}</div>}
      {loading ? (
        <div className="loading">The Data Is Loading...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((m) => {
            return <MovieCard movie={m} key={m.id} />;
          })}
        </div>
      )}
    </div>
  );
}
