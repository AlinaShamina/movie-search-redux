import axios from "axios"
import { SearchResponse, MovieDetails } from "../../types"

const API_KEY = import.meta.env.VITE_OMDB_API_KEY
const BASE_URL = "https://www.omdbapi.com/"

export const searchMoviesAPI = async (query: string) => {
  const response = await axios.get<SearchResponse>(
    `${BASE_URL}?apikey=${API_KEY}&s=${query}`
  )
  return response.data
}

export const fetchMovieDetailsAPI = async (id: string) => {
  const response = await axios.get<MovieDetails>(
    `${BASE_URL}?apikey=${API_KEY}&i=${id}`
  )
  return response.data
}