import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import { fetchMovieDetails } from "../features/movies/moviesSlice"
import Loader from "../components/Loader"
import ErrorMessage from "../components/ErrorMessage"

const MovieDetailsPage = () => {
  const { id } = useParams()
  const dispatch = useAppDispatch()

  const { selectedMovie, loading, error } =
    useAppSelector(state => state.movies)

  useEffect(() => {
    if (id) {
      dispatch(fetchMovieDetails(id))
    }
  }, [dispatch, id])

  if (loading) return <Loader />
  if (error) return <ErrorMessage message={error} />
  if (!selectedMovie) return null

  return (
    <div className="page">
      <div className="details-container">
        <img
          src={selectedMovie.Poster}
          alt={selectedMovie.Title}
        />

        <div className="details-info">
          <h1>{selectedMovie.Title}</h1>
          <p><strong>Год:</strong> {selectedMovie.Year}</p>
          <p><strong>Жанр:</strong> {selectedMovie.Genre}</p>
          <p><strong>Длительность:</strong> {selectedMovie.Runtime}</p>
          <p><strong>Режиссер:</strong> {selectedMovie.Director}</p>
          <p><strong>Актеры:</strong> {selectedMovie.Actors}</p>
          <p><strong>IMDb:</strong> {selectedMovie.imdbRating}</p>
          <p><strong>Сюжет:</strong> {selectedMovie.Plot}</p>
          <p><strong>Награды:</strong> {selectedMovie.Awards}</p>
        </div>
      </div>
    </div>
  )
}

export default MovieDetailsPage