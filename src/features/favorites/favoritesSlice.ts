import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { MovieSearchResult } from "../../types"

const saved = localStorage.getItem("favorites")

const initialState: MovieSearchResult[] = saved
  ? JSON.parse(saved)
  : []

const favoritesSlice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<MovieSearchResult>) {
      state.push(action.payload)
      localStorage.setItem("favorites", JSON.stringify(state))
    },
    removeFavorite(state, action: PayloadAction<string>) {
      const newState = state.filter(f => f.imdbID !== action.payload)
      localStorage.setItem("favorites", JSON.stringify(newState))
      return newState
    },
  },
})

export const { addFavorite, removeFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer