import { useAppSelector } from "../app/hooks"
import MovieCard from "../components/MovieCard"

const FavoritesPage = () => {
  const favorites = useAppSelector(
    state => state.favorites
  )

  return (
    <div className="page">
      <h1>Избранные фильмы</h1>

      {favorites.length === 0 && (
        <p>Нет избранных фильмов</p>
      )}

      <div className="movies-grid">
        {favorites.map(movie => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
        ))}
      </div>
    </div>
  )
}

export default FavoritesPage