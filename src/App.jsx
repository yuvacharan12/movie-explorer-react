import React,{useState,useEffect} from 'react'
import './App.css'
import mockMovies from './data/mockMovies'
import MovieCard from './components/MovieCard.jsx'
import MovieModal from './components/MovieModal.jsx'
import Header from './components/Header.jsx'
const MOVIES_INITIAL=20
const MOVIES_PER_LOAD=10
const App = () => {
  const [movies, setMovies] = useState([])
  const [visibleCount, setVisibleCount] = useState(MOVIES_INITIAL)
  const [modalMovie,setModalMovie]=useState(null)
  const [searchTerm,setSearchTerm] = useState("");
  const[sortYear,setSortYear]=useState(null);
  const[darkMode,setDarkMode]=useState(false);
  console.log(darkMode);
  useEffect(()=>{
    setMovies(mockMovies)
  },[])
  const handleMoreMovies=()=>{
    setVisibleCount((prevCount)=>prevCount+MOVIES_PER_LOAD)
  }
  const filterMovies = movies.filter((movie)=>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
);
  if(sortYear==="asc"){
    filterMovies.sort((a,b)=>a.year - b.year)

  }else if(sortYear ==="desc"){
    filterMovies.sort((a,b)=>b.year - a.year)

  }
  console.log(movies);
  const displayMovies=filterMovies.slice(0,visibleCount)
  return (
    <div className={darkMode ? "app dark": "app"}>
      <Header 
      searchTerm={searchTerm} 
      setSearchTerm={setSearchTerm} 
      sortYear={sortYear} 
      setSortYear={setSortYear}
      darkMode={darkMode}
      setDarkMode={setDarkMode}
      />
      <div className='movie-list'>
        {displayMovies.map((movie)=>(
          <MovieCard key={movie.id} movie={movie} openModal={setModalMovie} />
        ))}
      </div>
      {visibleCount<movies.length &&(
        <div className='load-more-container'>
        <button className='load-more-btn' onClick={handleMoreMovies}>Show More</button>
      </div>
    )}
    {
      modalMovie && (
        <MovieModal movie={modalMovie} closeModal={()=>setModalMovie(null)}/>
      )}
    </div>
  )
}

export default App