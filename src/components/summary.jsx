export default function Summary({totalMovies, watchedCount, unwatchedCount, filter, setFilter}){
   return (
     
  <section className="show-p">
   {totalMovies === 0 &&(
    <p>No movies found add one</p>
   )}
   
  {totalMovies > 0 && watchedCount === totalMovies && (
    <p>You watched everything!</p>
  )}

  {totalMovies > 0 && unwatchedCount > 0 && (
    <p>
      You have {unwatchedCount} unwatched movie
      {unwatchedCount > 1 ? "s" : ""}
    </p>
  )}

    <select value={filter}
    onChange={(e) => setFilter(e.target.value)}>
      <option value="all">All</option>
      <option  value="watched">Watched</option>
      <option  value="unwatched">Unwatched</option>
    </select>

  </section>
   )
}