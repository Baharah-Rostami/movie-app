export default function Header({title, setTitle, genere, setGenere, addMovie}){
    return(
         <header className="top-bar">
    <h2 className="logo">MovieApp</h2>

    <div className="movie-form">
      <input
        type="text"
        placeholder="Movie name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={genere} onChange={(e) => setGenere(e.target.value)}>
        <option>Genre</option>
        <option>Action</option>
        <option>Drama</option>
        <option>Comedy</option>
        <option>Horror</option>
      </select>

      <button onClick={addMovie}>Add Movie</button>
    </div>
  </header>
    )
}