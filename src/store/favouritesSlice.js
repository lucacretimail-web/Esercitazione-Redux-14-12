import { createSlice } from '@reduxjs/toolkit'

// Slice dei preferiti: lo stato è l'array dei lavori interi, così la pagina dei preferiti non rifà la fetch
const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: [],
  reducers: {
    addFavourite: (state, action) => {
      if (!state.some((job) => job._id === action.payload._id)) {
        state.push(action.payload)
      }
    },
    removeFavourite: (state, action) => state.filter((job) => job._id !== action.payload),
  },
})

export const { addFavourite, removeFavourite } = favouritesSlice.actions
export default favouritesSlice.reducer
