import React from 'react';
import "./App.css";
import Navbar from "./components/navbar/Navbar.jsx";
import MovieList from './components/movielist/MovieList.jsx';

const App =()=> {
  return (
    <div className="app">
      <Navbar />
      <MovieList />
    </div>  );
};
export default App;
