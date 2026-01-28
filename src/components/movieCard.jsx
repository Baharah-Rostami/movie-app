export default function MovieCard({movie, onToggle, remove}){
    return(
      
         <div className="card-movie">
      <div className="movie-mp">
     <video src={movie.movie} controls  ></video>
      </div>
      <div className="movie-statue">
        <h2>{movie.title}</h2>
        <p>{movie.genere}</p>
      <div className="card-btn">
        <button onClick={() => onToggle(movie.id)}>{movie.Watch ? "Watched " : "unwatched"}</button>
        <button onClick={() => remove(movie.id)}>Delete</button>
      </div>
      </div>
    </div>

    )
}