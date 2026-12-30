import React from 'react'
import './MovieCard.css'

const MovieCard = ({movie}) => {
  return (
      <a href={`https://www.themoviedb.org/movie/${movie.id}`} target='_blank' className='movieCard'>
        <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt= 'movie poster' className='moviePoster'/>
      <div className="movieDetails">
        <h3 className='movie_details_heading'>{movie.original_title}</h3>
        <div className="align_center movieDateRate">
            <p className='date'>{movie.release_date}</p>
            <p className='rating'>{movie.vote_average}</p>
        </div>
        <p className='movie_description'>
            {movie.overview.slice(0,100) + "..."}
        </p>
      </div>
      </a>
      
  )
}

export default MovieCard
