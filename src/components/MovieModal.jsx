import React from 'react'
import "./styles/MovieModal.css"
const MovieModal = ({movie,closeModal}) => {
    if(!movie) return null;
  return (
    <div className='model-overlay' onClick={closeModal}>
        <div className='modal-content' onClick={(e)=>e.stopPropagation()}>
            <button onClick={closeModal} className='close-btn'>X</button>
            <img src={movie.poster}/>
            <div className='modal-info'>
                <h2>{movie.title} ({movie.year})</h2>
                <p>Rating: {movie.rating}</p>
                <p>{movie.overview}</p>
                <button className='modal-action-btn' >Watch Trailer</button>
            </div>
        </div>
    </div>
  )
}

export default MovieModal