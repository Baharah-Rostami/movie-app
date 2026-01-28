import { useState } from 'react'
import './App.css'
import MovieCard from './components/movieCard';
import Header from './components/header';
import Summary from './components/summary';
function CreateID() {
 
  return crypto.randomUUID();
}
function App() {
  const [movies, setMovie] = useState([
    {
      id: CreateID(), 
      movie : "/src/stuffs/movie.react.mp4",
      title : "Dark", 
      genere: "Action",
      Watch: false,
    },
    
  ])
  const [title, setTitle] = useState("");
  const [genere , setGenere] = useState("");
  function addMovie(){
    if(!title || ! genere){
      return 
     
    }
     const newMovie = {
      id: CreateID(), 
      movie : "/src/stuffs/movie.react.mp4",
      title : title, 
      genere: genere,
      Watch: false,
      };
    setMovie ([...movies, newMovie]);
      setTitle("");
      setGenere("")
  }
  function toggleWatch (id){
    setMovie(
      movies.map(movie => movie.id === id ? {...movie, Watch: !movie.Watch} : movie)
    )
  }
  function removeMovie(idRemove) {
    const deletemovie =  movies.filter((movie) => movie.id !== idRemove);
    setMovie(deletemovie)
  }
  const [filter , setFilter] = useState("all")
   const filterMovies =  movies.filter((movie) => {
      if (filter === "all"){
        return true;
      } if(filter === "watched"){
        return movie.Watch === true;
      }if(filter === "unwatched"){
        return movie.Watch === false;
      } return true;
      
})
const totalMovies = movies.length;
const watchedCount = movies.filter(
  (movie) => movie.Watch === true
).length;

const unwatchedCount = movies.filter(
  (movie) => movie.Watch === false
).length;

  return (
    <>
   <Header 
   title={title}
   setTitle={setTitle}
   genere={genere}
   setGenere={setGenere}
   addMovie={addMovie}
   />
   <Summary 
   totalMovies={totalMovies}
   watchedCount={watchedCount}
   unwatchedCount={unwatchedCount}
   filter={filter}
   setFilter={setFilter}/>
   
   <main>
  {filterMovies.map(movie => (
  <MovieCard
    key={movie.id}
    movie={movie}
    onToggle={toggleWatch}
    remove={removeMovie}
  />
))}
   </main>
    </>
  )

}
export default App
