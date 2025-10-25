import { Route, Routes } from 'react-router-dom';
import MovieCard from './components/MovieCard';
import Home from './pages/Home';
import Favorite from './pages/Favorite';
import NavBar from './components/NavBar';
import './css/App.css';
import FavoriteProvider from './contexts/FavoriteContext';

function App() {
  return (
    <FavoriteProvider>
      <div className="main-content">
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="/favorites" element={<Favorite />}></Route>
          </Routes>
        </main>
      </div>
    </FavoriteProvider>
  );
}

export default App;
