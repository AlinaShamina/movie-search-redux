import { useState } from "react"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { searchMovies } from "../features/movies/moviesSlice"
import MovieCard from "../components/MovieCard"
import Loader from "../components/Loader"
import ErrorMessage from "../components/ErrorMessage"

const HomePage = () => {
  const [query, setQuery] = useState("")
  const dispatch = useAppDispatch()

  const { movies, loading, error } = useAppSelector(
    state => state.movies
  )

  const handleSearch = () => {
    if (query.trim()) {
      dispatch(searchMovies(query))
    }
  }

  return (
    <div className="page">
      <h1>Поиск фильмов</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Введите название фильма..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={e => {
            if (e.key === "Enter") {
              handleSearch()
            }
          }}
        />

        <button onClick={handleSearch}>
          Поиск
        </button>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && movies.length === 0 && (
        <p>Фильмы не найдены</p>
      )}

      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard
            key={movie.imdbID}
            movie={movie}
          />
        ))}
      </div>
    </div>
  )
}

export default HomePage