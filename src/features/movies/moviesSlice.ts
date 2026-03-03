import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { searchMoviesAPI, fetchMovieDetailsAPI } from "./moviesAPI"
import { MovieSearchResult, MovieDetails } from "../../types"

interface MoviesState {
  movies: MovieSearchResult[]
  selectedMovie: MovieDetails | null
  loading: boolean
  error: string | null
}

const initialState: MoviesState = {
  movies: [],
  selectedMovie: null,
  loading: false,
  error: null,
}

export const searchMovies = createAsyncThunk(
  "movies/search",
  async (query: string, { rejectWithValue }) => {
    try {
      const data = await searchMoviesAPI(query)
      if (data.Response === "False") {
        return rejectWithValue(data.Error)
      }
      return data.Search
    } catch {
      return rejectWithValue("Ошибка сети")
    }
  }
)

export const fetchMovieDetails = createAsyncThunk(
  "movies/details",
  async (id: string) => {
    return await fetchMovieDetailsAPI(id)
  }
)

const moviesSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(searchMovies.pending, state => {
        state.loading = true
        state.error = null
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false
        state.movies = action.payload
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.selectedMovie = action.payload
      })
  },
})

export default moviesSlice.reducer