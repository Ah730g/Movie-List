const API_Key = '6f0e974461a286833125bb79fe203226';
const BASE_URL = 'https://api.themoviedb.org/3';

export async function getPopularMovies() {
  const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_Key}`);
  const result = await response.json();
  console.log('hi');
  return result.results;
}
export async function getMovieByQuerey(query) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_Key}&query=${encodeURIComponent(
      query
    )}`
  );
  const result = await response.json();
  return result.results;
}
