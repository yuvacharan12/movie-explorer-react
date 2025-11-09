import React from 'react'
import "./styles/MovieCard.css"
const MovieCrad = ({movie,openModal}) => {
  return (
    <div className='movie-card' key={movie.id} onClick={()=>openModal(movie)}>
        <img src={movie.poster}/>
        <h3>{movie.title}</h3>
        <p>Rating: {movie.rating}</p>
    </div>
  )
}

export default MovieCrad