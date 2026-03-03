import { Link } from "react-router-dom"
import { MovieSearchResult } from "../types"
import { useAppDispatch, useAppSelector } from "../app/hooks"
import {
  addFavorite,
  removeFavorite,
} from "../features/favorites/favoritesSlice"

interface Props {
  movie: MovieSearchResult
}

const MovieCard = ({ movie }: Props) => {
  const dispatch = useAppDispatch()
  const favorites = useAppSelector(state => state.favorites)

  const isFavorite = favorites.some(
    fav => fav.imdbID === movie.imdbID
  )

  const handleToggleFavorite = () => {
    if (isFavorite) {
      dispatch(removeFavorite(movie.imdbID))
    } else {
      dispatch(addFavorite(movie))
    }
  }

  return (
    <div className="movie-card">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image"
        }
        alt={movie.Title}
      />

      <h3>{movie.Title}</h3>
      <p>{movie.Year}</p>
      <p>{movie.Type}</p>

      <button onClick={handleToggleFavorite}>
        {isFavorite
          ? "Удалить из избранного"
          : "В избранное"}
      </button>

      <Link to={`/movie/${movie.imdbID}`}>
        Подробнее
      </Link>
    </div>
  )
}

export default MovieCard